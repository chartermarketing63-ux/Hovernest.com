'use client';
import { useEffect, useRef, useState } from 'react';

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Which of n steps is active for a progress value. */
export const stepOf = (p: number, n: number) => Math.min(n - 1, Math.floor(p * n));

/* One shared, rAF-throttled scroll loop for every pinned section on the page.
   Progress is written straight to a CSS variable (--p) so scrolling never
   re-renders React; components only re-render when their step changes. */
type Sub = { el: HTMLElement; targets: HTMLElement[]; last: string; cb: (p: number) => void; top: number; total: number };
const subs = new Set<Sub>();
let raf = 0;
let bound = false;

function measure(s: Sub) {
  const r = s.el.getBoundingClientRect();
  s.top = r.top + window.scrollY;
  s.total = Math.max(1, s.el.offsetHeight - window.innerHeight);
}
function tick() {
  raf = 0;
  const y = window.scrollY;
  subs.forEach((s) => {
    // skip sections far off screen
    if (y + window.innerHeight < s.top - 200 || y > s.top + s.total + window.innerHeight + 200) return;
    const p = clamp((y - s.top) / s.total);
    const v = p.toFixed(3);
    if (v === s.last) return;
    s.last = v;
    // write --p only where it is used, so the browser restyles as little as possible
    s.targets.forEach((t) => t.style.setProperty('--p', v));
    s.cb(p);
  });
}
const schedule = () => { if (!raf) raf = requestAnimationFrame(tick); };
let lastW = 0;
function remeasure() {
  // Mobile URL bars fire resize on every scroll direction change: only re-measure on real width changes
  // (heights use svh, so pinned sections don't depend on the URL bar).
  subs.forEach(measure);
  schedule();
}
function onResize() {
  if (window.innerWidth === lastW) return schedule();
  lastW = window.innerWidth;
  remeasure();
}
function bind() {
  if (bound) return;
  bound = true;
  lastW = window.innerWidth;
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('load', remeasure);
}

/**
 * Progress (0..1) of a tall section scrolling past a pinned viewport.
 * Sets --p on the element every frame; returns the active step (0..steps-1)
 * and, if `fine` > 0, a coarse progress value quantised to 1/fine for text that must change.
 * `varTargets`: CSS selector (inside the section) of the elements that read --p; default the section itself.
 */
export function useScrollSteps<T extends HTMLElement>(steps: number, fine = 0, varTargets = '') {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);
  const [coarse, setCoarse] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    bind();
    const found = varTargets ? Array.from(el.querySelectorAll<HTMLElement>(varTargets)) : [];
    const s: Sub = {
      el, targets: found.length ? found : [el], last: '', top: 0, total: 1,
      cb: (p) => {
        setStep(stepOf(p, steps));
        if (fine) setCoarse(Math.round(p * fine) / fine);
      },
    };
    measure(s);
    subs.add(s);
    const ro = new ResizeObserver(() => { measure(s); schedule(); });
    ro.observe(el);
    schedule();
    return () => { subs.delete(s); ro.disconnect(); };
  }, [steps, fine, varTargets]);
  return [ref, step, coarse] as const;
}

'use client';

import { useEffect, useRef, useState } from 'react';

const PARTS = ['Fuselage', 'Wing', 'Lift rotors + pusher', 'Delivery capsule', 'Systems online'];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Drone keyframes across the hero scroll: [progress, rotY, rotX, x, y, cameraDist, roll]
const KEYS: [number, number, number, number, number, number, number][] = [
  [0.0, -0.55, 0.2, 1.1, 0.1, 13.5, 0],
  [0.5, -1.5, 0.3, 0.5, -0.1, 11.2, 0.1],
  [1.0, -2.6, 0.22, 0.2, 0.1, 12.2, -0.1],
];

function sample(p: number) {
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const t = smooth(clamp((p - a[0]) / (b[0] - a[0])));
  return a.map((v, k) => lerp(v, b[k], t)) as typeof a;
}

class Clock {
  private last = performance.now();
  private start = this.last;
  elapsed = 0;
  delta() {
    const now = performance.now();
    const d = (now - this.last) / 1000;
    this.last = now;
    this.elapsed = (now - this.start) / 1000;
    return d;
  }
}

export default function HeroScroll() {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stillRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'pending' | '3d' | 'still'>('pending');
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const [built, setBuilt] = useState(-1); // index of the last assembled stage

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = clamp(-r.top / Math.max(1, total));
      progressRef.current = p;
      setProgress(p);
      if (stillRef.current) {
        stillRef.current.style.transform = `translate3d(${-p * 18}%, ${-p * 30}%, 0) scale(${1 + p * 0.15})`;
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const { shouldUse3D } = await import('@/lib/drone');
      if (!shouldUse3D()) { setMode('still'); return; }
      const { createStage } = await import('@/lib/scene');
      if (disposed || !canvasRef.current) return;
      const stage = createStage(canvasRef.current);
      setMode('3d');
      const { renderer, scene, camera, drone, holder, shadow } = stage;
      shadow.visible = false; // flying in open sky
      let visible = false;
      let started = -1;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(canvasRef.current);
      const ro = new ResizeObserver(stage.resize);
      ro.observe(canvasRef.current);
      const mouse = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('pointermove', onMove);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const INTRO = reduce ? 0 : 2.6; // seconds for the staggered build
      let lastStage = -1;
      drone.assemble(reduce ? 1.2 : 0);
      if (reduce) setBuilt(PARTS.length - 1);
      const clock = new Clock();
      const cur = sample(0).slice();
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        const dt = Math.min(clock.delta(), 0.05);
        if (!visible) return;
        if (started < 0) started = clock.elapsed;
        const t = clock.elapsed - started;
        const target = sample(progressRef.current);
        for (let k = 1; k < cur.length; k++) cur[k] = lerp(cur[k], target[k], 1 - Math.pow(0.002, dt));
        const [, ry, rx, x, y, dist, roll] = cur;
        // staggered assembly intro
        const it = INTRO ? clamp((t - 0.2) / INTRO) : 1;
        if (it < 1 || lastStage < PARTS.length - 1) {
          const at = it * 1.12;
          drone.assemble(at);
          const st = Math.min(PARTS.length - 1, Math.floor((at - 0.2) / 0.16));
          if (st !== lastStage && st >= 0) { lastStage = st; setBuilt(st); }
        }
        const intro = 1 - smooth(it);
        holder.rotation.set(rx + mouse.y * 0.04, ry + mouse.x * 0.1 - intro * 1.1, roll + Math.sin(t * 0.8) * 0.02);
        holder.position.set(x, y + Math.sin(t * 1.3) * 0.07, 0);
        camera.position.set(0, 0.4 + intro * 0.6, dist + intro * 3.5);
        camera.lookAt(0, 0.3, 0);
        drone.setSpin(clamp((t - 0.2 - INTRO * 0.75) / 0.9));
        drone.update(dt);
        renderer.render(scene, camera);
      };
      loop();
      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener('pointermove', onMove);
        stage.dispose();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <section ref={wrapRef} className="hero" data-nav-dark aria-label="HATZE D1 in 3D">
      <div className="hero-sticky">
        <div className="hero-sky" aria-hidden />
        {mode !== '3d' && (
          <div ref={stillRef} className={`hero-still ${mode === 'pending' ? 'is-pending' : ''}`} aria-hidden>
            <picture>
              <source srcSet="/hatze/studio.webp" type="image/webp" />
              <img src="/hatze/studio.jpg" alt="" />
            </picture>
          </div>
        )}
        <canvas ref={canvasRef} className={`hero-canvas ${mode === '3d' ? 'is-on' : ''}`} aria-hidden />

        <div className="wrap hero3d-head">
          <p className="eyebrow eyebrow--light">HATZE D1 · R07 in 3D</p>
          <h2 className="mega mega--light">Built to deliver.</h2>
          <p className="body-s body--light">Scroll to fly around it. Four lift rotors, a rear pusher, the arch tail and the delivery capsule in its belly.</p>
        </div>
        {mode === '3d' && (
          <ol className={`hero-hud ${built >= PARTS.length - 1 ? 'is-done' : ''}`} aria-hidden style={{ opacity: 1 - clamp(progress * 5) }}>
            <li className="hero-hud-name">HATZE D1 · R07</li>
            {PARTS.map((p, i) => (
              <li key={p} className={i <= built ? 'is-on' : ''}><span>0{i + 1}</span>{p}</li>
            ))}
          </ol>
        )}
        <div className="hero-scrollcue" style={{ opacity: 1 - progress * 6 }} aria-hidden>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10.5" /><path d="M12 7v10M8 13l4 4 4-4" /></svg>
        </div>
      </div>
    </section>
  );
}

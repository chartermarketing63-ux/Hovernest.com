'use client';
import { useEffect, useRef, useState } from 'react';

const STEPS = [
  { k: '01', t: 'The capsule.', d: 'A sealed pod that rides in HATZE D1\u2019s belly. The drone stays in the air and lowers it on a cable.' },
  { k: '02', t: 'Opens at the doorstep.', d: 'The lower doors swing open and the parcel drops into the hub box drawer. No landing, no rotor wash at ground level.' },
  { k: '03', t: 'Every part, revealed.', d: 'Top shell, end caps, docking rail, winch latch, retaining bands and grip straps. Designed for a 3 kg payload.' },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function PodReveal() {
  const wrap = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const pRef = useRef(0);
  const [p, setP] = useState(0);
  const [mode, setMode] = useState<'pending' | '3d' | 'still'>('pending');
  const [names, setNames] = useState<string[]>([]);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const v = clamp(-r.top / Math.max(1, el.offsetHeight - window.innerHeight));
      pRef.current = v;
      setP(v);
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
      const THREE = await import('three');
      const { createPodStage } = await import('@/lib/pod');
      if (disposed || !canvas.current) return;
      const st = createPodStage(canvas.current);
      setMode('3d');
      setNames(st.anchors.map((a) => a.label));
      let visible = false;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(canvas.current);
      const ro = new ResizeObserver(st.resize);
      ro.observe(canvas.current);
      let cur = 0;
      let last = performance.now();
      const v = new THREE.Vector3();
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        const now = performance.now();
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const target = pRef.current;
        cur += (target - cur) * (1 - Math.pow(0.001, dt));
        const ex = clamp((cur - 0.18) / 0.62);
        st.explode(ex);
        const spin = -0.6 + cur * 1.6 + now * 0.00008;
        st.root.rotation.y = spin;
        st.root.rotation.x = 0.12 + ex * 0.1;
        const dist = 6.2 + ex * 2.6;
        st.camera.position.set(0, 1.2 + ex * 0.6, dist);
        st.camera.lookAt(0, -0.05, 0);
        st.renderer.render(st.scene, st.camera);
        // part labels follow their parts once exploded
        const box = labelsRef.current;
        if (box) {
          const show = clamp((ex - 0.7) / 0.2);
          const w = canvas.current!.clientWidth, h = canvas.current!.clientHeight;
          st.anchors.forEach((a, i) => {
            const el = box.children[i] as HTMLElement | undefined;
            if (!el) return;
            v.copy(a.center).applyMatrix4(a.anchor.matrixWorld).project(st.camera);
            el.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px)`;
            el.style.opacity = String(show);
          });
        }
      };
      loop();
      cleanup = () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); st.dispose(); };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  const step = p < 0.3 ? 0 : p < 0.6 ? 1 : 2;

  return (
    <section ref={wrap} className="pod" data-nav-dark aria-label="The HATZE D1 delivery capsule">
      <div className="pod-sticky">
        <div className="pod-glow" aria-hidden />
        <div className="pod-stage">
          {mode === 'still' && <img className="pod-still" src="/hatze/pod-exploded.webp" alt="Exploded view of the HATZE D1 delivery capsule" />}
          <canvas ref={canvas} className={`pod-canvas ${mode === '3d' ? 'is-on' : ''}`} aria-hidden />
          <div ref={labelsRef} className="pod-labels" aria-hidden>
            {names.map((n) => <span key={n} className="pod-label"><i />{n}</span>)}
          </div>
        </div>
        <div className="wrap pod-copy">
          <p className="eyebrow eyebrow--light">The delivery capsule</p>
          <ol className="pod-steps">
            {STEPS.map((s, i) => (
              <li key={s.k} className={i === step ? 'is-on' : ''}>
                <span className="pod-k">{s.k}</span>
                <h3 className="mega mega--sm mega--light">{s.t}</h3>
                <p className="body-s body--light">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="pod-bar" aria-hidden><span style={{ transform: `scaleX(${p})` }} /></div>
        </div>
      </div>
    </section>
  );
}

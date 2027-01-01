'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/site';

/** Full-screen HATZE D1 film as the opening of the home page. */
export default function VideoHero() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => setPaused(true));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!paused) v.play().catch(() => {});
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [paused]);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next) { v.currentTime = 0; v.play().catch(() => {}); setPaused(false); }
    setMuted(next);
  };
  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { v.play().catch(() => {}); setPaused(false); } else { v.pause(); setPaused(true); }
  };

  return (
    <section className="vhero" data-nav-dark aria-label="Hovernest drone delivery">
      <h1 className="sr-only">Hovernest: drone delivery, built for India</h1>
      <video
        ref={ref}
        className="vhero-video"
        poster="/video/hatze-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="HATZE D1 concept film"
      >
        <source src="/video/hatze-d1-1080.mp4" type="video/mp4" media="(min-width: 1100px)" />
        <source src="/video/hatze-d1-720.mp4" type="video/mp4" />
      </video>
      <div className="vhero-shade" aria-hidden />
      <div className="wrap vhero-foot">
        <p className="hero-sub">{SITE.goal}</p>
        <div className="vhero-actions">
          <div className="btn-row">
            <Link href="/partner" className="btn btn--light">Partner with Us</Link>
            <Link href="/internship" className="btn btn--ghost-light">Explore Internships</Link>
          </div>
          <div className="vhero-ctrl">
            <button onClick={togglePlay} aria-label={paused ? 'Play film' : 'Pause film'}>
              {paused
                ? <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                : <svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>}
            </button>
            <button onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Mute'}>
              {muted
                ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" /><path d="M17 9l4 6M21 9l-4 6" /></svg>
                : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>}
            </button>
          </div>
        </div>
        <p className="vhero-note">Concept visualisation of the preliminary HATZE D1 design. Not yet built or flown.</p>
      </div>
    </section>
  );
}

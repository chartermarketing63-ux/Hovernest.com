'use client';
import { useEffect, useRef, useState } from 'react';
import SplitText from './SplitText';
import Reveal from './Reveal';

/**
 * Full-bleed HATZE D1 film. Plays muted and looped while on screen (like Zipline's
 * product films); "Watch with sound" restarts it with audio and native controls.
 */
export default function HatzeFilm({ eyebrow = 'The film', title = 'Meet HATZE D1.', body }: { eyebrow?: string; title?: string; body?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduce) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const watch = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.loop = false;
    v.currentTime = 0;
    setSound(true);
    v.play().catch(() => {});
  };

  return (
    <section className="film" data-nav-dark>
      <div className="wrap film-head">
        <Reveal><p className="eyebrow eyebrow--light">{eyebrow}</p></Reveal>
        <SplitText as="h2" className="mega mega--xl mega--light">{title}</SplitText>
        {body && <Reveal delay={100}><p className="body-l body--light film-body">{body}</p></Reveal>}
      </div>
      <div className="wrap">
        <div className={`film-frame ${sound ? 'is-sound' : ''}`}>
          <video
            ref={ref}
            poster="/video/hatze-poster.webp"
            muted={!sound}
            loop={!sound}
            playsInline
            preload="metadata"
            controls={sound}
            aria-label="HATZE D1 concept film"
          >
            <source src="/video/hatze-d1-1080.mp4" type="video/mp4" media="(min-width: 1100px)" />
            <source src="/video/hatze-d1-720.mp4" type="video/mp4" />
          </video>
          {!sound && (
            <button className="film-play" onClick={watch} aria-label="Watch the HATZE D1 film with sound">
              <span className="film-play-dot" aria-hidden>
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
              </span>
              Watch with sound · 0:30
            </button>
          )}
        </div>
        <p className="film-note">Concept visualisation of the preliminary HATZE D1 design. Not yet built or flown.</p>
      </div>
    </section>
  );
}

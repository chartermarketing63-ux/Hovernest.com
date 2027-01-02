'use client';
import type { CSSProperties } from 'react';
import { useScrollSteps } from '@/lib/useScroll';

type Token = string | { img: string; alt: string };

/** Huge uppercase statement that lights up word by word, with inline image pills. */
export default function Kinetic({ lines }: { lines: Token[][] }) {
  // Words light up from --p (set by the scroll loop) in CSS: no React work while scrolling.
  const [ref] = useScrollSteps<HTMLElement>(1, 0, '.kinetic-text');
  const flat = lines.flat();
  let i = 0;
  return (
    <section ref={ref} className="kinetic" style={{ '--n': flat.length } as CSSProperties} aria-label={flat.filter((t) => typeof t === 'string').join(' ')}>
      <div className="kinetic-sticky">
        <p className="kinetic-text" aria-hidden>
          {lines.map((line, li) => (
            <span className="kinetic-line" key={li}>
              {line.map((tok) => {
                const idx = i++;
                const k = { '--k': idx } as CSSProperties;
                if (typeof tok === 'string') {
                  return <span key={idx} className="kinetic-word" style={k}>{tok} </span>;
                }
                return (
                  <span key={idx} className="kinetic-img" style={k}>
                    <img src={tok.img} alt={tok.alt} />
                  </span>
                );
              })}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

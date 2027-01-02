'use client';
import { useEffect, useState } from 'react';
import EnrollButton from './EnrollButton';
import { INTERNSHIP } from '@/lib/site';

/** Mobile bottom bar on the internship page, appears after the hero. */
export default function StickyEnroll() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      setShow(window.scrollY > window.innerHeight * 0.7 && !nearEnd);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className={`sticky-enroll ${show ? 'is-on' : ''}`} aria-hidden={!show}>
      <div className="sticky-enroll-txt">
        <strong>{INTERNSHIP.price}</strong>
        <span>{INTERNSHIP.mode} · {INTERNSHIP.duration} · Win {INTERNSHIP.prize}</span>
      </div>
      <EnrollButton showPrice={false} className="btn--sm" />
    </div>
  );
}

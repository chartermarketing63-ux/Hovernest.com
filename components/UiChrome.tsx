'use client';
import { useEffect, useState } from 'react';

/** Scroll-progress bar (scroll-linked, CSS) and a 12-column overlay toggled with the G key. */
export default function UiChrome() {
  const [grid, setGrid] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key.toLowerCase() !== 'g' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (t.closest('input, textarea, select, [contenteditable="true"]')) return;
      setGrid((g) => !g);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <>
      <div className="scroll-progress" aria-hidden />
      <div className={`grid-overlay ${grid ? 'is-on' : ''}`} aria-hidden>
        <div className="wrap">{Array.from({ length: 12 }, (_, i) => <span key={i} />)}</div>
      </div>
    </>
  );
}

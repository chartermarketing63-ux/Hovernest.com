'use client';
import { Children, cloneElement, isValidElement, useEffect, useRef, type CSSProperties, type ElementType, type ReactElement, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** ms before the first word moves */
  delay?: number;
  /** start on mount instead of when scrolled into view (hero) */
  immediate?: boolean;
};

/** Headline that rises in word by word (staggered), once, when it enters the viewport. */
export default function SplitText({ children, as: Tag = 'h2', className = '', delay = 0, immediate = false }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (immediate) {
      const id = requestAnimationFrame(() => el.classList.add('is-in'));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect(); }
    }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  let i = 0;
  const split = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === 'string' || typeof child === 'number') {
        return String(child).split(/(\s+)/).map((part, k) => {
          if (!part) return null;
          if (/^\s+$/.test(part)) return ' ';
          return (
            <span className="split-w" key={`w${i}-${k}`}>
              <span style={{ '--i': i++ } as CSSProperties}>{part}</span>
            </span>
          );
        });
      }
      if (isValidElement(child)) {
        const el = child as ReactElement<{ children?: ReactNode }>;
        if (el.type === 'br' || el.props.children == null) return el;
        return cloneElement(el, undefined, split(el.props.children));
      }
      return child;
    });

  return (
    <Tag ref={ref} className={`split ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {split(children)}
    </Tag>
  );
}

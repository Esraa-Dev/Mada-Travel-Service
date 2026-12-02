'use client';

import { useRef } from 'react';
import { cn } from '@/lib/cn';
import { gsap, registerGsap, SplitText, useGSAP, prefersReducedMotion } from '@/lib/motion';

type Mode = 'lines' | 'fade' | 'stagger';

/**
 * Scroll-triggered reveal that never hides content the visitor can already see.
 *
 * - The markup is always rendered visible (no pre-hydration hiding), so first paint shows everything.
 * - After hydration, only elements that start BELOW the fold get a scroll animation; anything already in
 *   view is left alone, so nothing flickers away and comes back.
 * - `immediate` uses the pure-CSS `rise-in` entrance (runs from the first frame, no JS needed).
 * - Reduced motion: no animation at all.
 *
 * Modes: `lines` (SplitText by whole lines — Arabic letter joining is never broken), `fade`, and
 * `stagger` (direct children, or descendants marked `data-reveal-item`).
 */
export function Reveal({
  as: Tag = 'div',
  mode = 'fade',
  delay = 0,
  className,
  children,
  immediate = false,
  ...rest
}: {
  as?: React.ElementType;
  mode?: Mode;
  delay?: number;
  className?: string;
  children: React.ReactNode;
  immediate?: boolean;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || immediate || prefersReducedMotion()) return;
      // Already on screen (or above it): keep it exactly as painted.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      registerGsap();
      const scrollTrigger = { trigger: el, start: 'top 88%', once: true };

      if (mode === 'lines') {
        const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'reveal-line' });
        gsap.from(split.lines, { yPercent: 105, duration: 1.1, stagger: 0.08, delay, scrollTrigger, onComplete: () => split.revert() });
        return () => split.revert();
      }
      if (mode === 'stagger') {
        const items = el.querySelectorAll('[data-reveal-item]');
        gsap.from(items.length ? items : el.children, { y: 28, autoAlpha: 0, stagger: 0.06, duration: 0.9, delay, scrollTrigger });
        return;
      }
      gsap.from(el, { y: 32, autoAlpha: 0, duration: 1, delay, scrollTrigger });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-reveal className={cn(immediate && 'rise-in', className)} {...rest}>
      {children}
    </Tag>
  );
}

'use client';

import { useId, useRef } from 'react';
import { cn } from '@/lib/cn';
import { gsap, queueRefresh, registerGsap, useGSAP } from '@/lib/motion';
const FRONT = 'M0 30 C 170 12, 360 6, 560 24 S 900 54, 1110 38 S 1360 12, 1440 20';
const BACK = 'M0 20 C 210 38, 450 44, 690 26 S 1060 4, 1270 18 S 1420 34, 1440 32';

export function HeroLightEdge({ to, className }: { to: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const gradId = `le-line-${useId().replace(/:/g, '')}`;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      registerGsap();
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const scrollTrigger = { trigger: el.parentElement ?? el, start: 'top top', end: 'bottom top', scrub: true, refreshPriority: -1 };
        const q = gsap.utils.selector(el);
        gsap.fromTo(q('[data-le=back]'), { xPercent: 0, y: 0 }, { xPercent: -2, y: -8, ease: 'none', scrollTrigger });
        gsap.fromTo(q('[data-le=glow]'), { opacity: 0.7 }, { opacity: 1, ease: 'none', scrollTrigger });
      });
      queueRefresh();
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('light-edge pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(6rem,10vw,9.5rem)]', className)}
      style={{ '--le-to': to } as React.CSSProperties}
    >
      <div data-le="glow" className="le-glow absolute inset-x-0 bottom-0 h-full" />

      <div className="absolute inset-x-0 -bottom-0.75 h-[calc(clamp(34px,4.8vw,72px)+3px)] rtl:-scale-x-100">
        <svg data-le="back" viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute -inset-x-[2%] bottom-0 h-full w-[104%]">
          <path d={`${BACK} V60 H0 Z`} fill="var(--le-to)" fillOpacity="0.38" />
        </svg>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d={`${FRONT} V60 H0 Z`} fill="var(--le-to)" />
          <rect x="0" y="56" width="1440" height="4" fill="var(--le-to)" />
        </svg>
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="le-line absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="var(--color-gold-500)" stopOpacity="0" />
              <stop offset="0.3" stopColor="var(--color-gold-500)" stopOpacity="0.55" />
              <stop offset="0.72" stopColor="var(--color-gold-300)" stopOpacity="1" />
              <stop offset="0.92" stopColor="var(--color-gold-500)" stopOpacity="0.55" />
              <stop offset="1" stopColor="var(--color-gold-500)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={FRONT} fill="none" stroke={`url(#${gradId})`} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}

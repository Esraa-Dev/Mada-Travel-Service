'use client';

import { useRef } from 'react';
import { cn } from '@/lib/cn';
import { gsap, queueRefresh, registerGsap, useGSAP } from '@/lib/motion';


const DESKTOP = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
const MOBILE = '(max-width: 767px) and (prefers-reduced-motion: no-preference)';


export function Parallax({
  speed = 0.2,
  scale,
  fade = false,
  trigger = 'self',
  className,
  children,
  as: Tag = 'div',
  ...rest
}: {
  speed?: number;
  scale?: [number, number];
  fade?: boolean;
  trigger?: 'self' | 'parent';
  className?: string;
  children?: React.ReactNode;
  as?: React.ElementType;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      registerGsap();
      const mm = gsap.matchMedia();
      const build = (factor: number) => {
        const scrollTrigger = {
          trigger: trigger === 'parent' && el.parentElement ? el.parentElement : el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
          refreshPriority: -1,
        };
        const travel = () => window.innerHeight * 0.32 * speed * factor;
        gsap.fromTo(
          el,
          { y: () => -travel(), scale: scale?.[0] ?? 1 },
          { y: () => travel(), scale: scale?.[1] ?? 1, ease: 'none', scrollTrigger },
        );
        if (fade) {
          gsap.to(el, {
            autoAlpha: 0,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'center 35%', end: 'bottom top', scrub: true, refreshPriority: -1 },
          });
        }
      };
      mm.add(DESKTOP, () => build(1));
      mm.add(MOBILE, () => build(0.55));
      queueRefresh();
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={cn('will-change-transform', className)} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Recede: as the visitor scrolls past, the element settles back (scales down slightly from its top edge),
 * so the content that follows appears to rise over it. Used by the internal hero window.
 */
export function Recede({ className, children, amount = 0.05 }: { className?: string; children: React.ReactNode; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      registerGsap();
      const mm = gsap.matchMedia();
      const build = (factor: number) => {
        gsap.fromTo(
          el,
          { scale: 1 },
          {
            scale: 1 - amount * factor,
            ease: 'none',
            transformOrigin: '50% 0%',
            scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true, refreshPriority: -1 },
          },
        );
      };
      mm.add(DESKTOP, () => build(1));
      mm.add(MOBILE, () => build(0.6));
      queueRefresh();
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Image reveal: a clip-path "window" opens as the frame enters the viewport while the photograph settles
 * from a slight zoom. Elements already on screen at load are never hidden.
 */
export function RevealFrame({
  className,
  children,
  from = 'bottom',
}: {
  className?: string;
  children: React.ReactNode;
  from?: 'bottom' | 'start' | 'center';
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already visible: leave it
      registerGsap();
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const rtl = document.documentElement.dir === 'rtl';
        const clip = {
          bottom: 'inset(100% 0% 0% 0%)',
          start: rtl ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
          center: 'inset(18% 18% 18% 18%)',
        }[from];
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
        tl.fromTo(el, { clipPath: clip }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'expo.inOut' });
        const media = el.querySelector('[data-reveal-media]');
        if (media) tl.fromTo(media, { scale: 1.18 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * A vertical route line that draws itself as the visitor scrolls through a sequence (itineraries,
 * step lists). The track is always visible; only the gold progress fills.
 */
export function RouteProgress({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el?.parentElement) return;
      registerGsap();
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top 70%', end: 'bottom 60%', scrub: 0.4, refreshPriority: -1 },
          },
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(el, { scaleY: 1 });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <span aria-hidden="true" className={cn('pointer-events-none absolute inset-y-0 w-px', className)}>
      <span className="absolute inset-0 bg-ink-900/12" />
      <span ref={ref} className="absolute inset-0 origin-top bg-gradient-to-b from-gold-500 via-gold-600 to-gold-700" />
    </span>
  );
}

/**
 * Sticky stacked panels: each panel pins while the next slides over it, and the covered panel recedes
 * (scales down and dims) so the stack reads as depth rather than a plain list.
 * Children must be <StackPanel> elements.
 */
export function StackDeck({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      registerGsap();
      const mm = gsap.matchMedia();
      const build = (factor: number) => {
        // Sticky panels report a fixed position while stuck, so progress is measured on the in-flow
        // anchors that sit before each panel (their layout position is always the panel's natural top).
        const anchors = gsap.utils.toArray<HTMLElement>('[data-stack-anchor]', root);
        const panels = gsap.utils.toArray<HTMLElement>('[data-stack-panel]', root);
        const vh = () => window.innerHeight;
        panels.forEach((panel, i) => {
          const layers = gsap.utils.toArray<HTMLElement>('[data-depth]', panel);
          const enter = { trigger: anchors[i], start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true, refreshPriority: -1 };
          // Arriving: each layer travels in proportion to its depth, so near layers overtake far ones.
          layers.forEach((layer) => {
            const d = Number(layer.dataset.depth) || 0;
            gsap.fromTo(layer, { y: () => d * vh() * 0.38 * factor }, { y: 0, ease: 'none', immediateRender: i > 0, scrollTrigger: enter });
          });
          const nextAnchor = anchors[i + 1];
          const inner = panel.querySelector<HTMLElement>('[data-stack-inner]');
          if (!nextAnchor || !inner) return;
          // Leaving: the covered panel recedes and dims while its layers keep drifting at their own speeds.
          const leave = { trigger: nextAnchor, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true, refreshPriority: -1 };
          gsap.to(inner, { scale: 0.9, yPercent: -3, ease: 'none', scrollTrigger: leave });
          const shade = panel.querySelector<HTMLElement>('[data-stack-shade]');
          if (shade) gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.65, ease: 'none', scrollTrigger: leave });
          layers.forEach((layer) => {
            const d = Number(layer.dataset.depth) || 0;
            gsap.to(layer, { y: () => -d * vh() * 0.18 * factor, ease: 'none', immediateRender: false, scrollTrigger: leave });
          });
        });
      };
      mm.add(DESKTOP, () => build(1));
      mm.add(MOBILE, () => build(0.5));
      queueRefresh();

      // Keyboard access: a panel can be covered by the one stacked over it, so when focus moves into a
      // panel, scroll to that panel's own resting position so the focused control is actually visible.
      const onFocus = (e: FocusEvent) => {
        const panel = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-stack-panel]');
        const anchor = panel?.previousElementSibling as HTMLElement | null;
        if (!panel || !anchor?.hasAttribute('data-stack-anchor')) return;
        const top = anchor.getBoundingClientRect().top + window.scrollY;
        if (Math.abs(window.scrollY - top) > 2) window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
      };
      root.addEventListener('focusin', onFocus);
      return () => {
        root.removeEventListener('focusin', onFocus);
        mm.revert();
      };
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

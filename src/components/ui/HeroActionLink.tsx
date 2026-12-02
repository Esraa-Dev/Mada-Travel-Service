'use client';

import Link from 'next/link';
import { cn } from '@/lib/cn';

/**
 * The internal hero's text action ("Contact options", "Read our story"…).
 *
 * In-page targets (#id) glide to the section, offset for the fixed header, instead of jumping; reduced motion
 * keeps the instant jump. Other targets are ordinary links. Hover, focus and press states all transition
 * (colour, underline, arrow, a slight press) so the interaction never feels abrupt.
 */
export function HeroActionLink({
  href,
  label,
  arrow,
  arabic,
  className,
  style,
}: {
  href: string;
  label: string;
  arrow: string;
  arabic: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', href);
    // Move focus for keyboard and screen-reader users without a second jump.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        'hero-action group/link inline-flex items-center gap-5 border-b border-white/40 pb-3 font-semibold text-white',
        arabic ? 'text-sm' : 'text-[11px] uppercase tracking-[0.2em] sm:text-xs',
        className,
      )}
      style={style}
    >
      <span>{label}</span>
      <span aria-hidden="true" className="hero-action-arrow text-lg">
        {arrow}
      </span>
    </Link>
  );
}

import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { RoutePlusIcon } from '@/components/ui/RoutePlusIcon';

/**
 * "Build your trip": a calm, recognisable action.
 *
 * An outline pill with the route icon in logo gold, the label and an arrow — no fill, no glow, no ambient motion,
 * so it sits comfortably beside the content. Hover/focus: the border warms to gold, a faint tint appears, the
 * route redraws itself and the arrow moves ahead. Two tones: `dark` (on navy or photographs) and `light`.
 *
 * It is a plain link: destination and behaviour are exactly those of the link it replaces.
 */
export function BuildTripLink({
  href,
  children,
  size = 'md',
  tone = 'light',
  active = false,
  className,
  rtl = false,
}: {
  href: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
  /** Current page is the trip builder (header). */
  active?: boolean;
  className?: string;
  rtl?: boolean;
}) {
  const Arrow = rtl ? ArrowLeft : ArrowRight;
  const s = {
    sm: { pill: 'h-10 gap-2 px-4 text-sm', icon: 16, arrow: 14, label: 'whitespace-nowrap' },
    md: { pill: 'min-h-12 gap-2.5 px-5 py-2 text-sm', icon: 17, arrow: 16, label: 'min-w-0 leading-snug' },
    lg: { pill: 'min-h-13 gap-3 px-6 py-2 text-[0.95rem]', icon: 18, arrow: 17, label: 'min-w-0 leading-snug' },
  }[size];

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn('trip-cta inline-flex max-w-full items-center rounded-full border font-semibold', tone === 'dark' ? 'trip-cta-dark' : 'trip-cta-light', s.pill, className)}
    >
      <RoutePlusIcon size={s.icon} className="trip-cta-icon shrink-0" />
      <span className={s.label}>{children}</span>
      <Arrow size={s.arrow} aria-hidden="true" className="trip-cta-arrow shrink-0" />
    </Link>
  );
}

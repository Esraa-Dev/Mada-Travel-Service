import Image from 'next/image';
import { HeroActionLink } from '@/components/ui/HeroActionLink';
import { cn } from '@/lib/cn';
import { Parallax } from '@/components/motion/Parallax';
import { HeroLightEdge } from '@/components/motion/HeroLightEdge';
import type { Locale } from '@/lib/i18n';

export type HeroCurve = 'white' | 'mist' | 'cream' | 'navy';

const PAGE_COLOR: Record<HeroCurve, string> = {
  white: 'var(--color-white)',
  mist: 'var(--color-paper)',
  cream: 'var(--color-sand)',
  navy: 'var(--color-ink-900)',
};

export interface HeroSection {
  id: string;
  label: string;
}

export function InternalHero({
  locale,
  eyebrow,
  title,
  accent,
  lede,
  image,
  imageAlt = '',
  mirror = false,
  action,
  size = 'lg',
  curve = 'white',
  objectPosition = 'center',
  sections,
  children,
  breadcrumb,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  accent?: string;
  lede?: string;
  image: string;
  imageAlt?: string;
  mirror?: boolean;
  action?: { href: string; label: string };
  size?: 'lg' | 'md' | 'full';
  curve?: HeroCurve;
  objectPosition?: string;
  sections?: HeroSection[];
  children?: React.ReactNode;
  breadcrumb?: React.ReactNode;
}) {
  const isArabic = locale === 'ar';
  const tall = size === 'lg' || size === 'full';
  const arrow = isArabic ? '←' : '→';
  const rise = (order: number) => ({ '--rise-order': order }) as React.CSSProperties;
  const resolvedPosition = objectPosition || 'center';

  return (
    <section
      className={cn(
        'no-print relative isolate flex flex-col justify-center overflow-hidden bg-ink-900 text-white',
        'min-h-svh',
        size === 'full'
          ? 'sm:min-h-[max(100svh,620px)]'
          : tall
            ? 'sm:min-h-175 lg:min-h-195'
            : 'sm:min-h-155 lg:min-h-170',
      )}
    >
      <div className="absolute inset-0 -z-10 h-full w-full">
        <Image
          src={image}
          alt={imageAlt}
          fill
          unoptimized
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={95}
          className="object-cover object-center"
          style={{
            objectPosition: resolvedPosition,
            transform: mirror ? 'scaleX(-1)' : undefined,
          }}
        />
      </div>

      {/* تعتيم بعد زيادته درجة واحدة */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink-900/40" />
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 -z-10 from-ink-900/85 via-ink-900/45 to-transparent',
          isArabic ? 'bg-linear-to-l' : 'bg-linear-to-r',
        )}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-ink-900/30 via-transparent to-ink-900/65"
      />

      {sections && sections.length > 1 && (
        <nav
          aria-label={eyebrow}
          className="absolute inset-e-16 top-1/2 z-10 hidden -translate-y-1/2 lg:block"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-e-3.25 top-1 bottom-1 w-px bg-white/30"
          />
          <ol className="relative flex flex-col items-end gap-7">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="group flex items-center gap-4">
                  <span
                    className={cn(
                      'text-xs transition-colors',
                      i === 0 ? 'text-white' : 'text-white/65 group-hover:text-white',
                    )}
                  >
                    {s.label}
                  </span>
                  <span
                    dir="ltr"
                    className={cn(
                      'relative z-10 bg-ink-900/0 px-1 font-mono',
                      i === 0
                        ? 'text-sm font-semibold tracking-[0.16em] text-gold-500'
                        : 'text-[10px] tracking-[0.12em] text-white/60 group-hover:text-white',
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="shell relative z-2 py-24 sm:py-28">
        <Parallax speed={-0.06} fade className="max-w-220">
          {breadcrumb && (
            <div className="rise-in mb-6 text-xs text-white/90" style={rise(0)}>
              {breadcrumb}
            </div>
          )}

          <div className="rise-in mb-7 flex items-center gap-4" style={rise(0)}>
            <span aria-hidden="true" className="h-px w-12 shrink-0 bg-lagoon-300" />
            <p
              className={cn(
                'text-[11px] font-medium text-white/90 sm:text-xs',
                isArabic ? 'tracking-normal' : 'uppercase tracking-[0.28em]',
              )}
            >
              {eyebrow}
            </p>
          </div>

          <h1
            className={cn(
              'rise-in text-white drop-shadow-sm',
              isArabic
                ? 'text-[clamp(2.4rem,5.6vw,4.6rem)] font-normal leading-[1.3]'
                : cn(
                    'font-light leading-[1.1] tracking-tight',
                    tall
                      ? 'text-[2.5rem] sm:text-6xl lg:text-[4.9rem]'
                      : 'text-[2.3rem] sm:text-5xl lg:text-[4.2rem]',
                  ),
            )}
            style={rise(1)}
          >
            {title}
            {accent && (
              <>
                <br />
                {accent}
              </>
            )}
          </h1>

          <div aria-hidden="true" className="rise-in mt-7 h-0.5 w-20 bg-lagoon-300" style={rise(1)} />

          {lede && (
            <p
              className={cn(
                'rise-in mt-7 max-w-140 text-sm font-normal text-white/95 sm:font-light sm:text-white/90 sm:text-base',
                isArabic
                  ? 'leading-loose sm:leading-[2.1]'
                  : 'leading-8 sm:leading-9',
              )}
              style={rise(2)}
            >
              {lede}
            </p>
          )}

          {children && (
            <div className="rise-in mt-7" style={rise(3)}>
              {children}
            </div>
          )}

          {action && (
            <HeroActionLink
              href={action.href}
              label={action.label}
              arrow={arrow}
              arabic={isArabic}
              className="rise-in mt-9"
              style={rise(3)}
            />
          )}
        </Parallax>
      </div>

      <HeroLightEdge to={PAGE_COLOR[curve]} className="z-1" />
    </section>
  );
}
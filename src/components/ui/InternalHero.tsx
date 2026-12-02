import Image from 'next/image';
import { HeroActionLink } from '@/components/ui/HeroActionLink';
import { cn } from '@/lib/cn';
import { Parallax } from '@/components/motion/Parallax';
import { HeroLightEdge } from '@/components/motion/HeroLightEdge';
import type { Locale } from "@/lib/i18n";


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
  locale: Locale,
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

  return (
    <section
      className={cn(
        'no-print relative isolate flex flex-col justify-end overflow-hidden bg-ink-900 text-white',
        size === 'full'
          ? 'min-h-[max(100svh,620px)]'
          : tall
            ? 'min-h-160 sm:min-h-175 lg:min-h-195'
            : 'min-h-145 sm:min-h-155 lg:min-h-170',
      )}
    >
       <Parallax speed={0.45} scale={[1.04, 1.14]} trigger="parent" className="absolute inset-x-0 top-[-14%] -z-10 h-[128%]">
        <div className="hero-drift absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={62}
          className="object-cover"
          style={{ objectPosition, transform: mirror ? 'scaleX(-1)' : undefined }}
        />
        </div>
      </Parallax> 
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink-900/25" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-ink-900/35 via-transparent to-ink-900/55" />
      <div aria-hidden="true" className={cn('absolute inset-0 -z-10 from-ink-900/90 via-ink-900/55 to-transparent', isArabic ? 'bg-linear-to-l' : 'bg-linear-to-r')} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] bg-[radial-gradient(#fff_0.6px,transparent_0.6px)] bg-size-[5px_5px]" />

      {sections && sections.length > 1 && (
        <nav aria-label={eyebrow} className="absolute inset-e-16 top-1/2 z-10 hidden -translate-y-1/2 lg:block">
          <span aria-hidden="true" className="pointer-events-none absolute inset-e-3.25 top-1 bottom-1 w-px bg-white/30" />
          <ol className="relative flex flex-col items-end gap-7">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="group flex items-center gap-4">
                  <span className={cn('text-xs transition-colors', i === 0 ? 'text-white' : 'text-white/65 group-hover:text-white')}>{s.label}</span>
                  <span
                    dir="ltr"
                    className={cn(
                      'relative z-10 bg-ink-900/0 px-1 font-mono',
                      i === 0 ? 'text-sm font-semibold tracking-[0.16em] text-gold-500' : 'text-[10px] tracking-[0.12em] text-white/60 group-hover:text-white',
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

      <div className={cn('shell relative z-2 pt-32 sm:pt-36', tall ? 'pb-[clamp(7.5rem,11vw,10rem)]' : 'pb-[clamp(7rem,10vw,9rem)]')}>
        <Parallax speed={-0.12} fade className="max-w-220">
          {breadcrumb && (
            <div className="rise-in mb-6 text-xs text-white/80" style={rise(0)}>
              {breadcrumb}
            </div>
          )}

          <div className="rise-in mb-7 flex items-center gap-4" style={rise(0)}>
            <span aria-hidden="true" className="h-px w-12 shrink-0 bg-lagoon-300" />
            <p className={cn('text-[11px] font-medium text-white/80 sm:text-xs', isArabic ? 'tracking-normal' : 'uppercase tracking-[0.28em]')}>{eyebrow}</p>
          </div>

          <h1
            className={cn(
              'rise-in text-white',
              isArabic
                ? 'text-[clamp(2.4rem,5.6vw,4.6rem)] font-normal leading-[1.3]'
                : cn('font-light leading-[1.1] tracking-tight', tall ? 'text-[2.5rem] sm:text-6xl lg:text-[4.9rem]' : 'text-[2.3rem] sm:text-5xl lg:text-[4.2rem]'),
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
              className={cn('rise-in mt-7 max-w-140 text-sm font-light text-white/80 sm:text-base', isArabic ? 'leading-loose sm:leading-[2.1]' : 'leading-8 sm:leading-9')}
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
            <HeroActionLink href={action.href} label={action.label} arrow={arrow} arabic={isArabic} className="rise-in mt-9" style={rise(3)} />
          )}
        </Parallax>
      </div>

      <HeroLightEdge to={PAGE_COLOR[curve]} className="z-1" />
    </section>
  );
}

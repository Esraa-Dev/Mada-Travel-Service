import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Section heading in the redesigned style: a short gold rule with a cyan eyebrow, a bold headline
 * (optionally with a cyan accent) and a short supporting line.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  lede,
  as: Tag = 'h2',
  align = 'start',
  tone = 'light',
  className,
  id,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  lede?: string;
  as?: 'h2' | 'h3';
  align?: 'start' | 'center';
  /** `light` for white/mist backgrounds, `dark` for navy. */
  tone?: 'light' | 'dark';
  className?: string;
  id?: string;
}) {
  const dark = tone === 'dark';
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center')}>
          <span aria-hidden="true" className="h-[2px] w-8 bg-gold-500" />
          <p className={cn('meta', dark ? 'text-mada-cyan' : 'text-cyan-deep')}>{eyebrow}</p>
        </div>
      )}
      <Reveal
        as={Tag}
        mode="lines"
        id={id}
        className={cn('display-m mt-4', dark ? 'text-white' : 'text-ink-900')}
      >
        {title}
        {accent && (
          <>
            {' '}
            <span className={dark ? 'text-lagoon-400' : 'text-lagoon-700'}>{accent}</span>
          </>
        )}
      </Reveal>
      {lede && <p className={cn('lede mt-5', dark ? 'text-white/75' : 'text-slate')}>{lede}</p>}
    </div>
  );
}

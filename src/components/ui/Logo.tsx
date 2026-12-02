import Image from 'next/image';
import type { Locale} from '@/lib/i18n';

type LogoProps = {
  locale: Locale
  tone?: 'dark' | 'light';
  className?: string;
  alt?: string;
};

const defaultAlt: Record<Locale,string> = {
  ar: 'مدى للسياحة والسفر — MADA Travel',
  en: 'MADA Travel',
  fr: 'MADA Travel',
};

export function Logo({
  locale,
  tone = 'dark',
  className = '',
  alt,
}: LogoProps) {
  const variant = tone === 'dark' ? 'dark' : 'light';

  return (
    <Image
      src={`/brand/mada-logo-${variant}.svg`}
      alt={alt ?? defaultAlt[locale]}
      width={2054}
      height={664}
      priority
      unoptimized
      className={`h-10 w-auto md:h-12 ${className}`}
    />
  );
}
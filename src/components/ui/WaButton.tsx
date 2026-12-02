import { WaIcon } from '@/components/layout/WhatsAppDock';
import { cn } from '@/lib/cn';
import type { Locale } from '@/lib/i18n';
import { composeMessage, waLink, type RouteId } from '@/lib/whatsapp';

/** A real link to WhatsApp with a structured, pre-filled message. Works without JS. */
export function WaButton({
  locale,
  route = 'sales',
  heading,
  fields = [],
  children,
  variant = 'solid',
  className = '',
}: {
  locale: Locale;
  route?: RouteId;
  heading: string;
  fields?: [string, string | number | null | undefined][];
  children: React.ReactNode;
  variant?: 'solid' | 'outline' | 'light';
  className?: string;
}) {
  const styles = {
    solid: 'bg-mada-cyan text-aqua-ink hover:bg-cyan-bright',
    outline: 'border border-current hover:text-mada-cyan',
    light: 'bg-white text-mada-navy hover:bg-mada-cyan',
  }[variant];
  return (
    <a
      href={waLink(route, composeMessage(locale, heading, fields))}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('inline-flex h-13 items-center justify-center gap-3 px-6 font-semibold transition-colors', styles, className)}
    >
      <WaIcon className="size-5" />
      {children}
    </a>
  );
}

'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { siteConfig } from '@/lib/content/site';
import { cn } from '@/lib/cn';
import { on } from '@/lib/events';
import { tr, type Locale} from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { composeMessage, waLink, type RouteId } from '@/lib/whatsapp';

export const WaIcon = ({ className = 'size-5' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.95 1.35-.5.05-1.13.07-1.82-.12a16.7 16.7 0 0 1-1.65-.61c-2.9-1.25-4.8-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.3 2.36 1.45.29.15.46.12.63-.07.17-.2.73-.85.92-1.15.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.7-.17 1.38Z" />
  </svg>
);

export function WhatsAppDock({ locale }: { locale: Locale}){
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<{
    route?: RouteId;
    message?: string;
  } | null>(null);

  const [peek, setPeek] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const isArabic = locale === 'ar';

  useEffect(
    () =>
      on('mada:wa', (d) => {
        setPreset((d as { route?: RouteId; message?: string }) ?? null);
        setOpen(true);
      }),
    [],
  );

  useEffect(() => setOpen(false), [pathname]);

  // Once per visit, the label slides out for a few seconds so the button introduces itself.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('mada.wa.peek') === '1';
      sessionStorage.setItem('mada.wa.peek', '1');
    } catch {}
    if (seen) return;
    const show = setTimeout(() => setPeek(true), 4500);
    const hide = setTimeout(() => setPeek(false), 9500);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    panelRef.current?.querySelector<HTMLElement>('a,button')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (pathname?.includes('/admin')) return null;

  const pageTitle = typeof document !== 'undefined' ? document.title : '';

  const messageFor = (route: RouteId) =>
    preset?.message && (!preset.route || preset.route === route)
      ? preset.message
      : composeMessage(locale, tr(ui.wa.greeting, locale), [
          [tr(ui.wa.page, locale), pageTitle],
        ]);

  return (
    <>
      {/* Floating WhatsApp button: pulse rings, a periodic gentle ring, and a label that slides out */}
      <div
        className="wa-dock fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-5 z-40 flex items-center gap-3 sm:bottom-6 sm:end-6"
        data-peek={peek && !open ? 'true' : undefined}
      >
        <span
          aria-hidden="true"
          className="wa-fab-label pointer-events-none hidden whitespace-nowrap rounded-full border border-white/12 bg-ink-900/90 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur-md md:block"
        >
          {tr(ui.wa.cta, locale)}
        </span>
        <span className="relative isolate grid">
          {/* Ripples sit behind the button, so they never tint it or catch taps */}
          <span aria-hidden="true" className={cn('wa-fab-pulse', open && 'wa-still')} />
          <span aria-hidden="true" className={cn('wa-fab-pulse', open && 'wa-still')} />
          <button
            type="button"
            onClick={() => {
              setPreset(null);
              setPeek(false);
              setOpen((v) => !v);
            }}
            aria-expanded={open}
            aria-controls="wa-sheet"
            aria-label={tr(ui.wa.cta, locale)}
            className="wa-fab relative grid size-14 place-items-center rounded-full text-ink-900 sm:size-[60px]"
          >
            {open ? (
              <X size={22} strokeWidth={2.2} />
            ) : (
              <span className="wa-fab-icon grid place-items-center">
                <WaIcon className="size-7" />
              </span>
            )}
          </button>
        </span>
      </div>

      {/* Contact Panel */}
      {open && (
        <div
          id="wa-sheet"
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-label={tr(ui.wa.choose, locale)}
          dir={isArabic ? 'rtl' : 'ltr'}
          className="
            fixed bottom-[calc(max(1.25rem,env(safe-area-inset-bottom))+4.5rem)]
            end-5 z-40 w-[min(23rem,calc(100vw-2.5rem))]
            overflow-hidden rounded-2xl
            border border-white/15 bg-ink-900/98
            text-white
            shadow-[0_24px_65px_rgba(3,25,52,0.42)]
            backdrop-blur-xl
            sm:end-6 sm:bottom-[6.25rem]
          "
        >
          {/* Panel Header */}
          <div className="border-b border-white/10 px-5 py-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-500">
                  MADA TRAVEL
                </span>

                <p className="mt-1 text-base font-semibold leading-snug text-white">
                  {tr(ui.wa.choose, locale)}
                </p>

                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  {isArabic
                    ? 'اختاري القسم المناسب للتواصل معنا'
                    : locale === 'fr'
                      ? 'Choisissez le service à contacter'
                      : 'Choose the department you want to contact'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={tr(ui.nav.close, locale)}
                className="
                  grid size-8 shrink-0 place-items-center rounded-full
                  border border-white/10 bg-white/5 text-white/75
                  transition-colors hover:bg-white/10 hover:text-white
                "
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Contact Options */}
          <ul className="p-2">
            {siteConfig.whatsapp.map((r) => (
              <li key={r.id}>
                <a
                  href={waLink(r.id, messageFor(r.id))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group flex items-center gap-3.5 rounded-xl
                    px-3 py-3 transition-colors duration-200
                    hover:bg-white/[0.06]
                  "
                >
                  <span
                    className="
                      grid size-10 shrink-0 place-items-center rounded-full
                      bg-lagoon-500/15 text-lagoon-400
                      transition-colors duration-200
                      group-hover:bg-lagoon-400 group-hover:text-aqua-ink
                    "
                  >
                    <WaIcon className="size-5" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white transition-colors group-hover:text-lagoon-400">
                      {tr(r.label, locale)}
                    </span>

                    <span className="mt-0.5 block text-xs text-white/65">
                      {tr(r.responseTime, locale)}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-white/35 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lagoon-400"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Pending Notice */}
          {siteConfig.whatsapp.some((r) => r.pending) && (
            <p className="mx-4 mb-4 rounded-xl border border-dashed border-gold-500/35 bg-gold-500/10 px-3 py-2 text-xs leading-relaxed text-gold-500">
              {tr(ui.wa.pendingNumber, locale)}
            </p>
          )}
        </div>
      )}
    </>
  );
}
'use client';

import { useState } from 'react';
import { HeroLightEdge } from '@/components/motion/HeroLightEdge';
import { BuildTripLink } from '@/components/ui/BuildTripLink';
import { Reveal } from '@/components/ui/Reveal';
import { WaButton } from '@/components/ui/WaButton';
import { cn } from '@/lib/cn';
import { destinations } from '@/lib/content/destinations';
import { localeHref, tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { composeMessage } from '@/lib/whatsapp';

const T = {
  eyebrow: {
    ar: 'جاهزون حين تكون جاهزاً',
    en: 'Ready when you are',
    fr: 'Prêts quand vous l’êtes',
  },
  title: {
    ar: 'رحلتك القادمة تبدأ برسالة واحدة',
    en: 'Your next journey starts with one message',
    fr: 'Votre prochain voyage commence par un seul message',
  },
  lede: {
    ar: 'أخبرنا بموعدك وعدد المسافرين، ونرد عليك عبر واتساب.',
    en: 'Tell us your dates and who is travelling, and we reply on WhatsApp.',
    fr: 'Indiquez-nous vos dates et qui voyage : nous vous répondons sur WhatsApp.',
  },
  wa: {
    ar: 'راسلنا على واتساب',
    en: 'Message us on WhatsApp',
    fr: 'Écrivez-nous sur WhatsApp',
  },
  heading: {
    ar: 'استفسار عن رحلة',
    en: 'Trip enquiry',
    fr: 'Demande de voyage',
  },
  whereTo: {
    ar: 'إلى أين؟',
    en: 'Where to?',
    fr: 'Où aller ?',
  },
  field: {
    ar: 'الوجهة',
    en: 'Destination',
    fr: 'Destination',
  },
  channel: {
    ar: 'واتساب • متاح الآن',
    en: 'WhatsApp • Online now',
    fr: 'WhatsApp • En ligne',
  },
  preview: {
    ar: 'معاينة الرسالة التي سترسلها عبر واتساب:',
    en: 'Preview of the message you will send on WhatsApp:',
    fr: 'Aperçu du message que vous enverrez sur WhatsApp :',
  },
  now: {
    ar: 'الآن',
    en: 'Now',
    fr: 'Maint.',
  },
};

export function ClosingScene({ locale }: { locale: Locale}){
  const places = destinations.map((d) => ({
    slug: d.slug,
    name: tr(d.name, locale),
  }));

  const [picked, setPicked] = useState<string | null>(null);
  const place = places.find((p) => p.slug === picked);
  const fields: [string, string | undefined][] = [
    [tr(T.field, locale), place?.name],
  ];
  const signature = composeMessage(
    locale,
    tr(T.heading, locale),
    fields,
  ).split('\n').at(-1);

  return (
    <section
      aria-labelledby="closing-title"
      className="no-print relative isolate overflow-hidden bg-gradient-to-br from-sand via-paper to-lagoon-50 text-ink-900"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-600/35 to-transparent"
      />

      <div className="shell relative grid items-center gap-12 pb-[clamp(8.5rem,14vw,12.5rem)] pt-[clamp(5.5rem,9.5vw,8rem)] lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="h-px w-10 shrink-0 bg-gold-700"
            />
            <p className="meta text-gold-800">{tr(T.eyebrow, locale)}</p>
          </div>

          <Reveal
            as="h2"
            mode="lines"
            id="closing-title"
            className="display-m mt-5 max-w-[18ch] font-medium text-ink-900"
          >
            {tr(T.title, locale)}
          </Reveal>

          <p className="lede mt-5 max-w-xl text-slate">
            {tr(T.lede, locale)}
          </p>

          <fieldset className="mt-8">
            <legend className="meta text-ink-800">
              {tr(T.whereTo, locale)}
            </legend>

            <div className="mt-3.5 flex flex-wrap gap-2.5">
              {places.map((p) => {
                const on = picked === p.slug;

                return (
                  <button
                    key={p.slug}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPicked(on ? null : p.slug)}
                    className={cn(
                      'h-10 rounded-full border px-4 text-sm font-medium transition-colors duration-300',
                      on
                        ? 'border-ink-900 bg-ink-900 text-gold-300'
                        : 'border-line bg-paper text-ink-900 hover:border-lagoon-700 hover:bg-lagoon-50',
                    )}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <BuildTripLink
            href={localeHref(locale, '/plan')}
            size="lg"
            tone="light"
            rtl={locale === 'ar'}
            className="mt-8"
          >
            {tr(ui.nav.plan, locale)}
          </BuildTripLink>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-line bg-paper shadow-xl shadow-ink-900/5">
            <div className="flex items-center justify-between gap-3 border-b border-paper/10 bg-ink-900 px-5 py-4 text-paper">
              <div className="flex min-w-0 items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/mada-mark-dark.svg"
                  alt=""
                  className="h-5 w-auto shrink-0"
                />

                <div className="min-w-0 border-s border-paper/15 ps-3">
                  <p className="truncate text-sm font-semibold text-paper">
                    MADA Travel
                  </p>
                  <p className="truncate text-xs text-lagoon-200">
                    {tr(T.channel, locale)}
                  </p>
                </div>
              </div>

              <span className="num shrink-0 border-b border-gold-300/50 pb-0.5 text-[11px] font-semibold tracking-wider text-gold-300">
                WA
              </span>
            </div>

            <div className="bg-sand px-5 py-6 sm:px-6">
              <p className="sr-only">{tr(T.preview, locale)}</p>

              <div className="flex justify-start">
                <div className="relative max-w-[88%] rounded-2xl rounded-ss-none border border-line bg-paper px-4 py-2.5 text-xs leading-6 text-ink-900">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 16"
                    className="pointer-events-none absolute -start-2.5 top-0 h-4 w-3 fill-paper rtl:-scale-x-100"
                  >
                    <path d="M12 0 L0 0 L12 14 Z" />
                  </svg>

                  <p>{tr(ui.response.immediate, locale)}</p>

                  <span className="mt-1 block text-end text-[10px] text-slate">
                    {tr(T.now, locale)}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <div
                  key={picked ?? 'none'}
                  className="msg-pop relative max-w-[92%] rounded-2xl rounded-ee-none border border-lagoon-200 bg-lagoon-50 px-4 py-3 text-sm leading-6 text-ink-950"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 16"
                    className="pointer-events-none absolute -end-2.5 bottom-0 h-4 w-3 fill-lagoon-50 rtl:-scale-x-100"
                  >
                    <path d="M0 16 L12 16 L0 2 Z" />
                  </svg>

                  <p className="font-semibold text-ink-950">
                    {tr(T.heading, locale)}
                  </p>

                  <p className={cn('mt-1', !place && 'text-slate')}>
                    - {tr(T.field, locale)}: {place ? place.name : '…'}
                  </p>

                  <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[11px] text-slate">
                    <span className="truncate">{signature}</span>
                    <span aria-hidden="true">•</span>
                    <span className="num shrink-0">{tr(T.now, locale)}</span>

                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 11"
                      fill="none"
                      className="h-3 w-4 shrink-0 text-lagoon-800"
                    >
                      <path
                        d="M1 5.8L4.2 9L10.5 2.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5.5 5.8L8.7 9L15 2.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-line bg-paper px-4 py-3.5 sm:px-5">
              <WaButton
                locale={locale}
                heading={tr(T.heading, locale)}
                fields={fields}
                className="h-12 w-full rounded-full bg-lagoon-800 text-sm font-semibold text-paper hover:bg-lagoon-900 sm:h-13 sm:text-base"
              >
                {tr(T.wa, locale)}
              </WaButton>
            </div>
          </div>
        </div>
      </div>

      <HeroLightEdge to="var(--color-ink-900)" />
    </section>
  );
}
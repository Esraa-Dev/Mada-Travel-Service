import Image from 'next/image';
import Link from 'next/link';
import { BuildTripLink } from '@/components/ui/BuildTripLink';
import { WaButton } from '@/components/ui/WaButton';
import { localeHref, tr, type Locale} from '@/lib/i18n';
import { ui } from '@/lib/ui';

const T = {
  eyebrow: { ar: 'من القراءة إلى السفر', en: 'From reading to travelling', fr: 'De la lecture au voyage' },
  title: { ar: 'حوّل هذا الدليل إلى رحلة.', en: 'Turn this guide into a trip.', fr: 'Faites de ce guide un voyage.' },
  titleIndex: { ar: 'حوّل ما قرأته إلى رحلة.', en: 'Turn what you read into a trip.', fr: 'Faites de vos lectures un voyage.' },
  body: {
    ar: 'اختر برنامجاً جاهزاً، أو أخبرنا بما تفكر فيه ونرد عليك عبر واتساب.',
    en: 'Pick a ready-made program, or tell us what you have in mind and we reply on WhatsApp.',
    fr: 'Choisissez un circuit, ou dites-nous ce que vous imaginez : nous vous répondons sur WhatsApp.',
  },
  programs: { ar: 'برامج', en: 'programs', fr: 'circuits' },
};

/**
 * The guides' call to action: an image-led composition, not a button in a card. The photograph of the place the
 * visitor has just read about dissolves into the brand depth gradient, where the invitation and the actions sit:
 * WhatsApp (primary), Build your trip, and the destination's programs when the guide has one.
 */
export function GuideTripCta({
  locale,
  photo,
  heading,
  destination,
  variant = 'guide',
}: {
  locale: Locale
  photo: { src: string; focal?: string } | null;
  /** Pre-filled WhatsApp heading. */
  heading: string;
  destination?: { slug: string; name: string } | null;
  variant?: 'guide' | 'index';
}) {
  const arrow = locale === 'ar' ? '←' : '→';
  return (
    <section className="guide-cta relative isolate overflow-hidden rounded-[2.25rem] bg-brand-depth text-white">
      {photo && (
        <div className="guide-cta-photo absolute inset-y-0 end-0 -z-10 w-full lg:w-[58%]">
          <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" quality={68} className="object-cover" style={{ objectPosition: photo.focal ?? 'center' }} />
        </div>
      )}
      <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
        <div className="lg:col-span-7">
          <p className="meta flex items-center gap-3 text-gold-300">
            <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
            {tr(T.eyebrow, locale)}
          </p>
          <h2 className="guide-cta-title mt-6 max-w-[16ch]">{tr(variant === 'index' ? T.titleIndex : T.title, locale)}</h2>
          <p className="lede mt-5 max-w-md text-white/80">{tr(T.body, locale)}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <WaButton locale={locale} heading={heading} className="closing-wa h-13 rounded-full px-7 text-sm">
              {tr(ui.wa.cta, locale)}
            </WaButton>
            <BuildTripLink href={localeHref(locale, '/plan')} tone="dark" rtl={locale === 'ar'}>
              {tr(ui.nav.plan, locale)}
            </BuildTripLink>
          </div>
          {destination && (
            <Link
              href={localeHref(locale, `/destinations/${destination.slug}`)}
              className="group/link mt-8 inline-flex items-center gap-3 border-b border-white/30 pb-1 text-sm font-semibold text-white/85 transition-colors duration-300 hover:border-lagoon-300 hover:text-lagoon-300"
            >
              {destination.name} · {tr(T.programs, locale)}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1">
                {arrow}
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

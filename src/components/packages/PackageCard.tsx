import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays, MapPin, UsersRound } from 'lucide-react';
import type { TravelPackage } from '@/lib/content/types';
import { localeHref, tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { PriceTag } from './PriceTag';
import { ShortlistButton } from './ShortlistButton';

export interface PackageCover {
  src: string;
  alt: string;
}

const LABELS = {
  view: { ar: 'تفاصيل البرنامج', en: 'View program', fr: 'Voir le circuit' },
  stops: { ar: 'مدن', en: 'stops', fr: 'étapes' },
};

/**
 * Package card in the redesigned style (rounded white card, photo with a destination chip). The whole
 * card links to the package page; the compare toggle sits above the link layer.
 */
export function PackageCard({
  pkg,
  locale,
  destinationName,
  cover,
  priority = false,
  compare = true,
}: {
  pkg: TravelPackage;
  locale: Locale;
  destinationName: string;
  cover?: PackageCover;
  priority?: boolean;
  compare?: boolean;
}) {
  const href = localeHref(locale, `/packages/${pkg.slug}`);
  const cities = Array.from(new Set(pkg.route.map((r) => tr(r.city, locale))));

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_50px_-30px_rgba(3,25,52,0.35)] ring-1 ring-ink-900/5 transition-[transform,box-shadow] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-30px_rgba(3,25,52,0.5)] motion-reduce:hover:translate-y-0">
      <div className="relative h-[230px] overflow-hidden sm:h-[250px]">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
          />
        ) : (
          <div className="absolute inset-0 bg-navy-raised" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/5 to-transparent" />
        <span className="absolute bottom-4 start-4 inline-flex items-center gap-1.5 rounded-full bg-ink-900/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          <MapPin size={13} aria-hidden="true" />
          {destinationName}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="num text-xs font-semibold text-gold-deep" dir="ltr">
          {pkg.code}
        </p>
        <h3 className="mt-1.5 text-xl font-semibold leading-snug tracking-tight text-mada-navy">
          <Link href={href} className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none">
            {tr(pkg.title, locale)}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-slate">{tr(pkg.summary, locale)}</p>

        <p className="mt-4 text-xs font-medium leading-6 text-mada-navy">
          {cities.join(isArabicJoin(locale))}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs font-medium text-slate">
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={15} className="text-mada-gold" aria-hidden="true" />
            <span className="num">{pkg.days}</span> {tr(ui.common.days, locale)} /{' '}
            <span className="num">{pkg.nights}</span> {tr(ui.common.nights, locale)}
          </span>
          {pkg.travellers != null && (
            <span className="inline-flex items-center gap-2">
              <UsersRound size={15} className="text-mada-cyan" aria-hidden="true" />
              <span className="num">{pkg.travellers}</span> {tr(ui.common.travellers, locale)}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <PriceTag price={pkg.price} locale={locale} compact />
          {compare && (
            <div className="relative z-10">
              <ShortlistButton slug={pkg.slug} locale={locale} />
            </div>
          )}
        </div>

        <span className="mt-6 inline-flex min-h-12 w-full items-center justify-between rounded-full bg-steel px-5 text-xs font-semibold text-white transition-colors duration-300 group-hover:bg-steel-hover">
          <span>{LABELS.view[locale]}</span>
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-mada-cyan group-hover:text-aqua-ink">
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </span>
        </span>
      </div>
    </article>
  );
}

const isArabicJoin = (locale: Locale) => (locale === 'ar' ? ' ← ' : ' → ');
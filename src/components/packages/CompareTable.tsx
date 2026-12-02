'use client';

import Link from 'next/link';
import type { Destination, TravelPackage } from '@/lib/content/types';
import { localeHref, tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { useShortlist } from './Shortlist';
import { PriceTag } from './PriceTag';

/** Side-by-side comparison of shortlisted packages (max 3). */
export function CompareTable({ packages, destinations, locale }: { packages: TravelPackage[]; destinations: Pick<Destination, 'slug' | 'name'>[]; locale: Locale }) {
  const { items, toggle, clear } = useShortlist();
  const T = (ar: string, en: string, fr: string) => (locale === 'ar' ? ar : locale === 'fr' ? fr : en);
  const list = items.map((s) => packages.find((p) => p.slug === s)).filter(Boolean) as TravelPackage[];

  if (!list.length)
    return (
      <div className="rounded-3xl bg-white py-16 text-center">
        <p className="text-xl">{T('لم تضف أي برنامج للمقارنة بعد.', 'You haven’t added any programs to compare yet.', 'Vous n’avez encore ajouté aucun circuit à comparer.')}</p>
        <Link href={localeHref(locale, '/packages')} className="link-underline mt-4 inline-block font-semibold text-cyan-deep">{tr(ui.nav.packages, locale)} →</Link>
      </div>
    );

  const rows: { k: string; render: (p: TravelPackage) => React.ReactNode }[] = [
    { k: T('الوجهة', 'Destination', 'Destination'), render: (p) => destinations.find((d) => d.slug === p.destination)?.name ? tr(destinations.find((d) => d.slug === p.destination)!.name, locale) : '' },
    { k: T('المدة', 'Duration', 'Durée'), render: (p) => <span><span className="num">{p.days}</span> {tr(ui.common.days, locale)} / <span className="num">{p.nights}</span> {tr(ui.common.nights, locale)}</span> },
    { k: T('المسافرون', 'Travellers', 'Voyageurs'), render: (p) => (p.travellers ? <span className="num">{p.travellers}</span> : <span className="pending">{tr(ui.common.pending, locale)}</span>) },
    { k: T('المسار', 'Route', 'Itinéraire'), render: (p) => p.route.map((r) => `${tr(r.city, locale)} (${r.nights})`).join(' → ') },
    { k: T('الإقامة', 'Stay', 'Hébergement'), render: (p) => p.accommodation.map((a) => `${a.nights}× ${tr(a.category, locale)}`).join('، ') },
    { k: T('النقل', 'Transport', 'Transports'), render: (p) => <ul className="space-y-1">{p.transport.map((x) => <li key={x.en}>{tr(x, locale)}</li>)}</ul> },
    { k: T('يشمل', 'Includes', 'Inclus'), render: (p) => (p.includes.length ? <ul className="space-y-1">{p.includes.map((x) => <li key={x.en}>✓ {tr(x, locale)}</li>)}</ul> : <span className="pending">{tr(ui.common.pending, locale)}</span>) },
    { k: T('السعر', 'Price', 'Prix'), render: (p) => <PriceTag price={p.price} locale={locale} compact /> },
  ];

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <button type="button" onClick={clear} className="text-sm font-semibold text-slate underline underline-offset-4">{T('مسح المقارنة', 'Clear comparison', 'Effacer la comparaison')}</button>
      </div>
      <div className="overflow-x-auto rounded-3xl border border-line bg-white" role="region" aria-label={T('جدول المقارنة', 'Comparison table', 'Tableau de comparaison')} tabIndex={0}>
        <table className="w-full min-w-[48rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-mada-navy align-bottom">
              <th scope="col" className="w-40" />
              {list.map((p) => (
                <th key={p.slug} scope="col" className="p-4 text-start align-bottom">
                  <span dir="ltr" className="num block text-xs text-slate">{p.code}</span>
                  <Link href={localeHref(locale, `/packages/${p.slug}`)} className="mt-1 block text-lg font-bold hover:text-cyan-deep">{tr(p.title, locale)}</Link>
                  <button type="button" onClick={() => toggle(p.slug)} className="mt-2 text-xs font-semibold text-slate underline">{T('إزالة', 'Remove', 'Retirer')}</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.k} className="border-b border-mada-navy/10 align-top">
                <th scope="row" className="p-4 text-start font-semibold text-slate">{r.k}</th>
                {list.map((p) => <td key={p.slug} className="p-4">{r.render(p)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

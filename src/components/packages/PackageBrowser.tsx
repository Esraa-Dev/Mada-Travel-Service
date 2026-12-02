'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { Destination, TravelPackage } from '@/lib/content/types';
import { localeHref, tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { cn } from '@/lib/cn';
import { PackageCard, type PackageCover } from './PackageCard';
import { useShortlist } from './Shortlist';

const DURATIONS = [
  { id: 'short', min: 1, max: 6, label: { ar: 'حتى 6 أيام', en: 'Up to 6 days', fr: 'Jusqu’à 6 jours' } },
  { id: 'mid', min: 7, max: 10, label: { ar: '7 – 10 أيام', en: '7–10 days', fr: '7 à 10 jours' } },
  { id: 'long', min: 11, max: 99, label: { ar: '11 يوماً فأكثر', en: '11+ days', fr: '11 jours et plus' } },
] as const;

type TripCategoryId = 'all' | 'relaxation' | 'fun-adventure' | 'comprehensive';

const TRIP_CATEGORIES: {
  id: Exclude<TripCategoryId, 'all'>;
  label: { ar: string; en: string; fr: string };
  match: (p: TravelPackage) => boolean;
}[] = [
  {
    id: 'relaxation',
    label: {
      ar: 'رحلة استجمام',
      en: 'Relaxation Trip',
      fr: 'Voyage détente',
    },
    match: (p) =>
      p.slug === 'bali-special-offer-10-days' ||
      p.slug === 'phuket-private-pool-5-days' ||
      (p.styles.includes('private-pool') && p.days <= 6),
  },
  {
    id: 'fun-adventure',
    label: {
      ar: 'رحلة ترفيه ومرح',
      en: 'Fun & Adventure Trip',
      fr: 'Voyage loisirs & aventure',
    },
    match: (p) =>
      p.slug === 'phuket-private-pool-9-days' ||
      p.slug === 'phuket-bangkok-9-days' ||
      p.slug === 'kuala-lumpur-langkawi-11-days' ||
      p.styles.includes('theme-parks'),
  },
  {
    id: 'comprehensive',
    label: {
      ar: 'رحلة شاملة',
      en: 'Comprehensive Trip',
      fr: 'Circuit complet',
    },
    match: (p) => p.slug === 'malaysia-grand-circuit-14-days' || p.days >= 11,
  },
];

const T = {
  filter: { ar: 'تصفية البرامج', en: 'Filter programs', fr: 'Filtrer les circuits' },
  placeholder: { ar: 'مدينة، رمز البرنامج…', en: 'City, program code…', fr: 'Ville, code du circuit…' },
  all: { ar: 'الكل', en: 'All', fr: 'Tous' },
  any: { ar: 'الكل', en: 'Any', fr: 'Toutes' },
  style: { ar: 'نوع الرحلة', en: 'Trip style', fr: 'Type de voyage' },
  duration: { ar: 'المدة', en: 'Duration', fr: 'Durée' },
  clear: { ar: 'مسح التصفية', en: 'Clear filters', fr: 'Effacer les filtres' },
  program: { ar: 'برنامج', en: 'programs', fr: 'circuits' },
  programOne: { ar: 'برنامج', en: 'program', fr: 'circuit' },
  none: { ar: 'لا توجد برامج مطابقة.', en: 'No matching programs.', fr: 'Aucun circuit ne correspond.' },
  custom: { ar: 'دعنا نصمم برنامجاً لك خلال 24 ساعة', en: 'Let us design one for you within 24 hours', fr: 'Laissez-nous en préparer un pour vous en 24 heures' },
  results: { ar: 'البرامج المتاحة', en: 'Available programs', fr: 'Circuits disponibles' },
  sort: { ar: 'الترتيب', en: 'Sort', fr: 'Trier' },
  recommended: { ar: 'المقترح', en: 'Recommended', fr: 'Recommandés' },
  shortest: { ar: 'الأقصر أولاً', en: 'Shortest first', fr: 'Les plus courts' },
  longest: { ar: 'الأطول أولاً', en: 'Longest first', fr: 'Les plus longs' },
};

const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');

const pill = (active: boolean) =>
  cn(
    'inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors',
    active ? 'bg-steel text-white' : 'border border-line bg-white text-mada-navy hover:border-mada-cyan',
  );

/**
 * Package filters (destination, trip style, duration, text) and sort, over a grid of package cards.
 * Filter state lives in the URL so a filtered view can be shared or bookmarked.
 */
export function PackageBrowser({
  packages,
  destinations,
  covers,
  locale,
}: {
  packages: TravelPackage[];
  /** Only slug and name are needed (keeps the client payload small). */
  destinations: Pick<Destination, 'slug' | 'name'>[];
  covers: Record<string, PackageCover>;
  locale: Locale;
}) {
  const { items } = useShortlist();
  // Filters live in the URL query so a filtered view can be shared. The page itself is static, so the
  // query is read after mount (the server renders the unfiltered list, which is also the no-JS view).
  const [sp, setSp] = useState(() => new URLSearchParams());
  useEffect(() => {
    const read = () => setSp(new URLSearchParams(window.location.search));
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);

  const dest = sp.get('destination') ?? 'all';
  const style = (sp.get('style') ?? 'all') as TripCategoryId;
  const duration = sp.get('duration') ?? 'all';
  const q = sp.get('q') ?? '';
  const sort = sp.get('sort') ?? 'recommended';
  const L = (v: { ar: string; en: string; fr: string }) => v[locale];

  const apply = (next: URLSearchParams) => {
    setSp(next);
    const query = next.toString();
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${query ? `?${query}` : ''}`);
  };

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(sp.toString());
    if (!value || value === 'all' || (key === 'sort' && value === 'recommended')) next.delete(key);
    else next.set(key, value);
    apply(next);
  };

  const usedDestinations = useMemo(
    () => destinations.filter((d) => packages.some((p) => p.destination === d.slug)),
    [destinations, packages],
  );

  const list = useMemo(() => {
    const d = DURATIONS.find((x) => x.id === duration);
    const selectedCategory = TRIP_CATEGORIES.find((c) => c.id === style);

    const out = packages.filter(
      (p) =>
        (dest === 'all' || p.destination === dest) &&
        (!selectedCategory || selectedCategory.match(p)) &&
        (!d || (p.days >= d.min && p.days <= d.max)) &&
        (!q ||
          norm(
            `${p.title.ar} ${p.title.en} ${p.title.fr ?? ''} ${p.code} ${p.route
              .map((r) => `${r.city.ar} ${r.city.en}`)
              .join(' ')}`,
          ).includes(norm(q))),
    );

    if (sort === 'duration-asc') out.sort((a, b) => a.days - b.days);
    if (sort === 'duration-desc') out.sort((a, b) => b.days - a.days);
    return out;
  }, [packages, dest, style, duration, q, sort]);

  const anyFilter = dest !== 'all' || style !== 'all' || duration !== 'all' || q;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <aside className="lg:col-span-3" aria-label={L(T.filter)}>
        <div className="space-y-7 rounded-3xl border border-line bg-white p-6 lg:sticky lg:top-28">
          <label className="block">
            <span className="meta text-slate">{tr(ui.nav.search, locale)}</span>
            <input
              value={q}
              onChange={(e) => set('q', e.target.value)}
              className="field"
              placeholder={L(T.placeholder)}
            />
          </label>

          <fieldset>
            <legend className="meta text-slate">{tr(ui.nav.destinations, locale)}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {['all', ...usedDestinations.map((d) => d.slug)].map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={dest === s}
                  onClick={() => set('destination', s)}
                  className={pill(dest === s)}
                >
                  {s === 'all' ? L(T.all) : tr(usedDestinations.find((d) => d.slug === s)!.name, locale)}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="meta text-slate">{L(T.style)}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={style === 'all'}
                onClick={() => set('style', 'all')}
                className={pill(style === 'all')}
              >
                {L(T.all)}
              </button>
              {TRIP_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={style === cat.id}
                  onClick={() => set('style', cat.id)}
                  className={pill(style === cat.id)}
                >
                  {L(cat.label)}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="meta text-slate">{L(T.duration)}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {[{ id: 'all', label: T.any }, ...DURATIONS].map((d) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={duration === d.id}
                  onClick={() => set('duration', d.id)}
                  className={pill(duration === d.id)}
                >
                  {L(d.label)}
                </button>
              ))}
            </div>
          </fieldset>

          {anyFilter && (
            <button
              type="button"
              onClick={() => apply(new URLSearchParams())}
              className="text-sm font-semibold text-cyan-deep underline underline-offset-4"
            >
              {L(T.clear)}
            </button>
          )}
        </div>
      </aside>

      <div className="lg:col-span-9">
        <h2 className="sr-only">{L(T.results)}</h2>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 text-sm">
          <p aria-live="polite">
            <span className="num font-bold">{list.length}</span> {list.length === 1 ? L(T.programOne) : L(T.program)}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {items.length > 0 && (
              <Link
                href={localeHref(locale, '/compare')}
                className="font-semibold text-gold-deep underline-offset-4 hover:underline"
              >
                {tr(ui.nav.compare, locale)} (<span className="num">{items.length}</span>) →
              </Link>
            )}
            <label className="flex items-center gap-2">
              <span className="text-slate">{L(T.sort)}</span>
              <select
                value={sort}
                onChange={(e) => set('sort', e.target.value)}
                className="field !w-auto !py-1.5 pe-6 text-sm"
              >
                <option value="recommended">{L(T.recommended)}</option>
                <option value="duration-asc">{L(T.shortest)}</option>
                <option value="duration-desc">{L(T.longest)}</option>
              </select>
            </label>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="py-16">
            <p className="text-xl">{L(T.none)}</p>
            <Link href={localeHref(locale, '/plan')} className="link-underline mt-4 inline-block font-semibold text-cyan-deep">
              {L(T.custom)} →
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {list.map((p, i) => (
              <PackageCard
                key={p.slug}
                pkg={p}
                locale={locale}
                destinationName={tr(
                  destinations.find((d) => d.slug === p.destination)?.name ?? { ar: '', en: '', fr: '' },
                  locale,
                )}
                cover={covers[p.slug]}
                priority={i < 2}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
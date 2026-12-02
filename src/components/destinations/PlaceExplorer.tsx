'use client';

import { useMemo, useState } from 'react';
import type { Attraction, AttractionKind } from '@/lib/content/types';
import { tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');

/** Filterable index of places (text search + kind + region). Inspired by competitor place directories. */
export function PlaceExplorer({
  places,
  locale,
}: {
  places: Attraction[];
  locale: Locale;
}) {
  const T = (ar: string, en: string, fr: string) =>
    locale === 'ar' ? ar : locale === 'fr' ? fr : en;
  const [q, setQ] = useState('');
  const [kind, setKind] = useState<AttractionKind | 'all'>('all');
  const [region, setRegion] = useState('all');
  const kinds = useMemo(() => Array.from(new Set(places.map((p) => p.kind))), [places]);
  const regions = useMemo(
    () => Array.from(new Set(places.map((p) => tr(p.region, locale)))),
    [places, locale],
  );
  const list = places.filter(
    (p) =>
      (kind === 'all' || p.kind === kind) &&
      (region === 'all' || tr(p.region, locale) === region) &&
      (!q || norm(`${p.name.ar} ${p.name.en} ${tr(p.summary, locale)}`).includes(norm(q))),
  );

  return (
    <div>
      <div className="grid gap-4 border-b border-mada-navy/15 pb-6 md:grid-cols-[1fr_auto_auto] md:items-end">
        <label className="block">
          <span className="meta text-slate">{T('ابحث عن معلم', 'Find a place', 'Trouver un lieu')}</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="field"
            placeholder={T('مثال: تلفريك', 'e.g. cable car', 'ex. téléphérique')}
          />
        </label>
        <label className="block min-w-44">
          <span className="meta text-slate">{T('المنطقة', 'Region', 'Région')}</span>
          <select value={region} onChange={(e) => setRegion(e.target.value)} className="field">
            <option value="all">{T('كل المناطق', 'All regions', 'Toutes les régions')}</option>
            {regions.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <div role="group" aria-label={T('النوع', 'Type', 'Type')} className="flex flex-wrap gap-2">
          {(['all', ...kinds] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm transition-colors ${
                kind === k
                  ? 'bg-steel text-white'
                  : 'border border-line bg-white hover:border-mada-cyan'
              }`}
            >
              {k === 'all' ? T('الكل', 'All', 'Tous') : tr(ui.kinds[k], locale)}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm text-slate" aria-live="polite">
        <span className="num">{list.length}</span>{' '}
        {T(
          'معلماً',
          list.length === 1 ? 'place' : 'places',
          list.length === 1 ? 'lieu' : 'lieux',
        )}
      </p>
      <ol className="mt-2">
        {list.map((p) => (
          <li
            key={p.id}
            id={`place-${p.id}`}
            className="grid scroll-mt-28 gap-2 border-b border-line py-6 target:bg-mada-cyan/10 md:grid-cols-12 md:gap-8"
          >
            <p className="meta text-cyan-deep md:col-span-3">
              {tr(p.region, locale)} · {tr(ui.kinds[p.kind], locale)}
            </p>
            <h3 className="text-xl font-bold md:col-span-4">{tr(p.name, locale)}</h3>
            <p className="text-slate md:col-span-5">{tr(p.summary, locale)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
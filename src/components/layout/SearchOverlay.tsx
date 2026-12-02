'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { on } from '@/lib/events';
import { localeHref, tx, type Locale } from '@/lib/i18n';
import type { SearchItem } from '@/lib/search';

const kindLabel: Record<SearchItem['kind'], Record<Locale, string>> = {
  destination: { ar: 'وجهة', en: 'Destination', fr: 'Destination' },
  package: { ar: 'برنامج', en: 'Package', fr: 'Circuit' },
  place: { ar: 'معلم', en: 'Place', fr: 'Lieu' },
  guide: { ar: 'دليل', en: 'Guide', fr: 'Guide' },
  page: { ar: 'صفحة', en: 'Page', fr: 'Page' },
};

const copy = {
  dialog: { ar: 'البحث في الموقع', en: 'Search the site', fr: 'Rechercher sur le site' },
  placeholder: { ar: 'ابحث عن وجهة، معلم، أو برنامج…', en: 'Search destinations, places, packages…', fr: 'Rechercher une destination, un lieu, un circuit…' },
  empty: { ar: 'لا توجد نتائج', en: 'No results', fr: 'Aucun résultat' },
} satisfies Record<string, Record<Locale, string>>;

/** Normalises Arabic letter variants so "كوالالمبور" / "كوالا لمبور" / "أ/ا" match. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[ً-ْ]/g, '')
    .replace(/\s+/g, '');

/** Site-wide search across destinations, places, packages, guides and key pages (⌘K / Ctrl+K). */
export function SearchOverlay({ locale, index }: { locale: Locale; index: SearchItem[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => on('mada:search', () => setOpen(true)), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) {
      setQ('');
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const results = useMemo(() => {
    const n = norm(q);
    const list = n ? index.filter((i) => norm(`${i.title.ar}${i.title.en}${i.keywords}`).includes(n)) : index.filter((i) => i.kind !== 'place');
    return list.slice(0, 12);
  }, [q, index]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-mada-navy/80 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={copy.dialog[locale]}
        className="mx-auto mt-[10vh] w-[min(42rem,calc(100vw-2rem))] border border-white/10 bg-mada-navy text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-5">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-mada-cyan" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') setActive((a) => Math.min(a + 1, results.length - 1));
              if (e.key === 'ArrowUp') setActive((a) => Math.max(a - 1, 0));
              if (e.key === 'Enter' && results[active]) router.push(localeHref(locale, results[active].href));
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
            placeholder={copy.placeholder[locale]}
            className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-white/35"
          />
          <kbd className="hidden text-xs text-white/40 sm:block">ESC</kbd>
        </div>
        <ul id="search-results" role="listbox" className="max-h-[60vh] overflow-y-auto py-2">
          {results.length === 0 && <li className="px-5 py-8 text-center text-slate-light">{copy.empty[locale]}</li>}
          {results.map((r, i) => (
            <li key={r.href + i} id={`sr-${i}`} role="option" aria-selected={i === active}>
              <Link
                href={localeHref(locale, r.href)}
                onMouseEnter={() => setActive(i)}
                className={`flex items-center justify-between gap-4 px-5 py-3 ${i === active ? 'bg-white/8 text-mada-cyan' : ''}`}
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{tx(r.title, locale)}</span>
                  <span className="block truncate text-sm text-slate-light">{tx(r.hint, locale)}</span>
                </span>
                <span className="meta shrink-0 text-white/40">{kindLabel[r.kind][locale]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

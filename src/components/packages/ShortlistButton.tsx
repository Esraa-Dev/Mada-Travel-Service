'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { useShortlist } from './Shortlist';

export function ShortlistButton({
  slug,
  locale,
  tone = 'light',
}: {
  slug: string;
  locale: Locale;
  tone?: 'light' | 'dark';
}) {
  const { has, toggle, max } = useShortlist();
  const [note, setNote] = useState<string | null>(null);
  const on = has(slug);
  const T = (ar: string, en: string, fr: string) =>
    locale === 'ar' ? ar : locale === 'fr' ? fr : en;
  const label = on
    ? T('في المقارنة ✓', 'In compare ✓', 'Comparé ✓')
    : T('+ أضف للمقارنة', '+ Compare', '+ Comparer');

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-pressed={on}
        onClick={(e) => {
          e.preventDefault();
          const r = toggle(slug);
          if (r === 'full') {
            setNote(T(`الحد الأقصى ${max} برامج`, `Max ${max} packages`, `${max} circuits maximum`));
            setTimeout(() => setNote(null), 2200);
          }
        }}
        className={`relative z-10 inline-flex min-h-6 items-center text-sm font-semibold underline-offset-4 hover:underline ${
          on ? 'text-gold-deep' : tone === 'dark' ? 'text-white/70' : 'text-slate'
        }`}
      >
        {label}
      </button>
      {note && (
        <span
          role="status"
          className="absolute top-full mt-1 whitespace-nowrap bg-steel px-2 py-1 text-xs text-white"
        >
          {note}
        </span>
      )}
    </span>
  );
}
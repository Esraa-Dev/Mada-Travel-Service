'use client';

import { useState } from 'react';
import { tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';

/** Web Share API with clipboard fallback. */
export function ShareButton({ title, locale, className = '' }: { title: string; locale: Locale; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={`text-sm font-semibold underline-offset-4 hover:underline ${className}`}
      onClick={async () => {
        const url = window.location.href;
        try {
          if (navigator.share) await navigator.share({ title, url });
          else {
            await navigator.clipboard.writeText(url);
            setDone(true);
            setTimeout(() => setDone(false), 2000);
          }
        } catch {
          /* user cancelled */
        }
      }}
    >
      {done ? tr(ui.common.copied, locale) : `↗ ${tr(ui.common.share, locale)}`}
    </button>
  );
}

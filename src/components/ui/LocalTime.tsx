'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/lib/i18n';

/** Live local time in a destination's time zone (client-side Intl; no backend needed). */
export function LocalTime({ timeZone, locale }: { timeZone: string; locale: Locale }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return <span className="num">--:--</span>;

  const fmt = new Intl.DateTimeFormat(
    locale === 'ar' ? 'ar-EG-u-nu-latn' : locale === 'fr' ? 'fr-FR' : 'en-GB',
    { hour: '2-digit', minute: '2-digit', timeZone, weekday: 'short' },
  );

  return (
    <time className="num" dateTime={now.toISOString()} suppressHydrationWarning>
      {fmt.format(now)}
    </time>
  );
}
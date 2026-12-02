import { tr, type Locale} from '@/lib/i18n';
import type { TravelPackage } from '@/lib/content/types';
import { ui } from '@/lib/ui';

/**
 * The package route drawn as a horizon line: each stop is a node whose segment length
 * is proportional to its nights. A recurring brand device (gold = the route).
 */
export function RouteLine({ pkg, locale, tone = 'light', size = 'md' }: { pkg: TravelPackage; locale: Locale ,tone?: 'light' | 'dark'; size?: 'md' | 'lg' }) {
  const total = pkg.route.reduce((s, r) => s + r.nights, 0) || 1;
  const muted = tone === 'dark' ? 'text-white/50' : 'text-slate';
  return (
    <div className="w-full" aria-label={pkg.route.map((r) => `${tr(r.city, locale)} ${r.nights} ${tr(ui.common.nights, locale)}`).join('، ')}>
      <div className="flex w-full" aria-hidden>
        {pkg.route.map((r, i) => (
          <div key={i} style={{ flexGrow: r.nights }} className="relative min-w-0">
            <div className="flex items-center">
              <span className={`relative z-10 block shrink-0 ${size === 'lg' ? 'size-3' : 'size-2'} rotate-45 bg-mada-gold`} />
              <span className="h-px flex-1 bg-mada-gold/50" />
            </div>
            <p className={`mt-2 truncate pe-3 ${size === 'lg' ? 'text-base font-semibold' : 'text-sm font-medium'}`}>{tr(r.city, locale)}</p>
            <p className={`num text-xs ${muted}`}>
              {r.nights} {r.nights === 1 ? tr(ui.common.night, locale) : tr(ui.common.nights, locale)}
            </p>
          </div>
        ))}
        <span aria-hidden className={`${size === 'lg' ? 'size-3' : 'size-2'} mt-0 shrink-0 rotate-45 border border-mada-gold`} />
      </div>
      <span className="sr-only">{`${total} ${tr(ui.common.nights, locale)}`}</span>
    </div>
  );
}

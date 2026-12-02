import { fmtNumber, tr, type Locale} from '@/lib/i18n';
import type { PackagePrice } from '@/lib/content/types';
import { ui } from '@/lib/ui';

/** Shows "Starting from X MYR" ONLY for verified prices; otherwise an honest "price on request". */
export function PriceTag({ price, locale, tone = 'light', compact = false }: { price: PackagePrice; locale: Locale,tone?: 'light' | 'dark'; compact?: boolean }) {
  const muted = tone === 'dark' ? 'text-white/70' : 'text-slate';
  if (price.verified && price.amount != null) {
    return (
      <div>
        <p className={`text-xs ${muted}`}>{tr(ui.price.from, locale)}</p>
        <p className="mt-0.5 text-2xl font-bold">
          <span className="num">{fmtNumber(price.amount, locale)}</span> <span className="text-sm font-semibold">{tr(ui.price.currency, locale)}</span>
        </p>
        <p className={`text-xs ${muted}`}>{tr(price.basis, locale)}</p>
      </div>
    );
  }
  return (
    <div>
      <p className="font-semibold">{tr(ui.price.onRequest, locale)}</p>
      {!compact && <p className={`mt-0.5 text-xs ${tone === 'dark' ? 'text-mada-cyan' : 'text-cyan-deep'}`}>{tr(ui.price.onRequestNote, locale)}</p>}
    </div>
  );
}

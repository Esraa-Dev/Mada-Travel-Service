/**
 * Content guard: enforces MADA's publishing rules on any text.
 *  - Never mention visa services.
 *  - Never display hotel names (list seeded from names found in client source materials;
 *    extend it in the admin Settings or here).
 *  - Never display local partner names (list empty until the client shares partner names
 *    internally — add them here so they are blocked, never published).
 * Shared by the admin dashboard (live warnings) and scripts/content-guard.mjs (CI).
 */
export const BANNED_TERMS: { term: string; reason: 'visa' | 'hotel' | 'partner' }[] = [
  { term: 'visa', reason: 'visa' },
  { term: 'تأشيرة', reason: 'visa' },
  { term: 'تأشيرات', reason: 'visa' },
  { term: 'فيزا', reason: 'visa' },
  // Hotel brands/properties seen in client materials (internal list; never rendered).
  { term: 'Ramada', reason: 'hotel' },
  { term: 'Wyndham', reason: 'hotel' },
  { term: 'Le Resort', reason: 'hotel' },
  { term: 'Le Dome', reason: 'hotel' },
  { term: 'Grand Mercure', reason: 'hotel' },
  { term: 'Fairfield', reason: 'hotel' },
  { term: 'Marriott', reason: 'hotel' },
  { term: 'Dayang Bay', reason: 'hotel' },
  { term: 'Oakwood', reason: 'hotel' },
  { term: 'Adya', reason: 'hotel' },
  { term: 'Hompton', reason: 'hotel' },
  { term: 'Zenith', reason: 'hotel' },
  { term: 'Sunway Clio', reason: 'hotel' },
  { term: 'Pyramid Hotel', reason: 'hotel' },
  { term: 'Marina Bay Sands', reason: 'hotel' },
];

export interface GuardHit {
  path: string;
  term: string;
  reason: 'visa' | 'hotel' | 'partner';
  excerpt: string;
}

/** Walks any JSON-like value and reports banned terms found in string leaves. */
export function scan(value: unknown, path = '', skip: (p: string) => boolean = () => false): GuardHit[] {
  const hits: GuardHit[] = [];
  const walk = (v: unknown, p: string) => {
    if (skip(p)) return;
    if (typeof v === 'string') {
      const lower = v.toLowerCase();
      for (const b of BANNED_TERMS) {
        const re = b.reason === 'visa' && /^[a-z]+$/i.test(b.term) ? new RegExp(`\\b${b.term}\\b`, 'i') : null;
        if (re ? re.test(v) : lower.includes(b.term.toLowerCase())) {
          const i = lower.indexOf(b.term.toLowerCase());
          hits.push({ path: p, term: b.term, reason: b.reason, excerpt: v.slice(Math.max(0, i - 30), i + b.term.length + 30) });
        }
      }
    } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, p ? `${p}.${k}` : k));
  };
  walk(value, path);
  return hits;
}

/** Internal-only fields that may legitimately reference source names (never rendered publicly). */
export const internalField = (p: string) => /\.(source|flags)(\[|\.|$)/.test(p) || /^pricingInbox/.test(p);

import type { Offer, Testimonial } from './types';

/**
 * Seasonal offers. The client has not confirmed any offer yet, so the only entry is
 * a DRAFT example that demonstrates the structure in the admin dashboard.
 * Drafts never render on the public site; /offers shows an honest empty state.
 */
export const offers: Offer[] = [
  {
    id: 'offer-example-draft',
    status: 'draft',
    title: {
      ar: 'مثال: عرض موسمي (مسودة)',
      en: 'Example: seasonal offer (draft)',
      fr: 'Exemple : offre saisonnière (brouillon)',
    },
    occasion: {
      ar: 'مناسبة موسمية',
      en: 'Seasonal occasion',
      fr: 'Occasion saisonnière',
    },
    body: {
      ar: 'هذه مسودة توضيحية لا تُعرض للزوار. أضف العروض الحقيقية بعد تأكيدها من الإدارة.',
      en: 'Illustrative draft, never shown to visitors. Add real offers once management confirms them.',
      fr: 'Brouillon illustratif, jamais affiché aux visiteurs. Ajoutez les offres réelles une fois validées par la direction.',
    },
    validFrom: null,
    validTo: null,
    packageSlugs: ['kuala-lumpur-langkawi-11-days'],
  },
];

export const publishedOffers = () => offers.filter((o) => o.status === 'published');

/**
 * Testimonials: intentionally EMPTY. MADA has not provided customer feedback yet and we
 * never fabricate reviews. The UI section stays hidden while this list has no published items.
 */
export const testimonials: Testimonial[] = [];
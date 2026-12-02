import type { Photo } from './media-types';
import type { DestinationSlug } from './types';
import { photos } from './photos';

export type { Photo };

export const photoById = (id: string): Photo | undefined => photos.find((p) => p.id === id);

export const art = {
  homeHero: 'my-kl-skyline',
  reel: [
    { dest: 'malaysia', photo: 'my-kl-twins-dusk', caption: { ar: 'كوالالمبور · تشغيل مباشر', en: 'Kuala Lumpur · operated by MADA' } },
    { dest: 'malaysia', photo: 'my-langkawi', caption: { ar: 'لنكاوي · تشغيل مباشر', en: 'Langkawi · operated by MADA' } },
    { dest: 'thailand', photo: 'th-phangnga', caption: { ar: 'خليج فانج نجا، بوكيت', en: 'Phang Nga Bay, Phuket' } },
    { dest: 'bali', photo: 'bali-terraces', caption: { ar: 'مدرجات الأرز، أوبود', en: 'Rice terraces, Ubud' } },
    { dest: 'indonesia', photo: 'id-bromo', caption: { ar: 'جبل برومو، جاوة الشرقية', en: 'Mount Bromo, East Java' } },
    { dest: 'vietnam', photo: 'vn-halong', caption: { ar: 'خليج ها لونج', en: 'Ha Long Bay' } },
    { dest: 'singapore', photo: 'sg-marina', caption: { ar: 'مارينا باي', en: 'Marina Bay' } },
  ] as const,
  destination: {
    malaysia: { hero: 'my-kl-twins-dusk', gallery: ['my-langkawi-beach', 'my-petronas', 'my-langkawi', 'my-penang', 'my-cameron'] },
    thailand: { hero: 'th-phangnga', gallery: ['th-islands', 'th-beach', 'th-bangkok'] },
    bali: { hero: 'bali-terraces', gallery: ['bali-fields'] },
    indonesia: { hero: 'id-bromo', gallery: ['id-prambanan'] },
    vietnam: { hero: 'vn-halong', gallery: ['vn-lagoon'] },
    singapore: { hero: 'sg-marina', gallery: ['sg-river', 'sg-shophouses'] },
  } satisfies Record<DestinationSlug, { hero: string; gallery: string[] }>,
  packageCover: {
    'bali-special-offer-10-days': '/packages/malaysia-villa-pool-package-card.webp',
    'kuala-lumpur-langkawi-11-days': '/packages/malaysia-cable-car-package-card.webp',
    'malaysia-grand-circuit-14-days': '/packages/malaysia-tea-hills-package-card.webp',
    'phuket-private-pool-5-days': '/packages/malaysia-sea-view-pool-package-card.webp',
    'phuket-private-pool-9-days': '/packages/malaysia-infinity-pool-package-card.webp',
    'phuket-bangkok-9-days': '/packages/malaysia-beach-package-card.webp',
  } as Record<string, string>,
  pages: {
    services: 'sg-shophouses',
    partners: 'my-petronas',
    plan: 'my-langkawi-paddy',
    about: 'id-bromo',
    contact: 'sg-river',
    offers: 'th-beach',
    packages: 'vn-halong',
    destinations: 'th-phangnga',
    guides: 'my-cameron',
    howToBook: 'vn-lagoon',
  },
};
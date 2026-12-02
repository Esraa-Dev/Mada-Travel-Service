import type { MetadataRoute } from 'next';
import { destinations } from '@/lib/content/destinations';
import { publishedPackages } from '@/lib/content/packages';
import { publishedOffers } from '@/lib/content/offers';
import { guides } from '@/lib/content/guides';
import { siteConfig } from '@/lib/content/site';
import { LOCALES } from '@/lib/i18n';

/** Every public page in Arabic, English and French, each listing its language alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/destinations',
    '/packages',
    // Offers stays out of the sitemap until a confirmed offer is published.
    ...(publishedOffers().length ? ['/offers'] : []),
    '/services',
    '/partners',
    '/plan',
    '/about',
    '/contact',
    '/how-to-book',
    '/guides',
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...publishedPackages().map((p) => `/packages/${p.slug}`),
    ...guides.map((g) => `/guides/${g.slug}`),
  ];
  const lastModified = new Date();
  return paths.flatMap((p) =>
    LOCALES.map((locale) => ({
      url: `${siteConfig.url}/${locale}${p}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: p === '' ? 1 : p.includes('malaysia') || p.startsWith('/packages') ? 0.9 : 0.7,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${siteConfig.url}/${l}${p}`])) },
    })),
  );
}

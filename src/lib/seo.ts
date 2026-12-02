import type { Metadata } from 'next';
import { LOCALES, type Locale } from './i18n';
import { siteConfig } from './content/site';

const OG_LOCALE: Record<Locale, string> = { ar: 'ar_AR', en: 'en_GB', fr: 'fr_FR' };

export function pageMeta(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  _ogImage?: string,
): Metadata {
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `/${l}${path}`]));
  const image = { url: '/photos/default.webp', width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...languages, 'x-default': `/ar${path}` },
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: `${siteConfig.url}/${locale}${path}`,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}
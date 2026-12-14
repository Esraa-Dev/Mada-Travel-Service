import { HomeHero } from '@/components/home/HomeHero';
import FeaturedTravelPackages from '@/components/home/FeaturedTravelPackages';
// import TravelerTestimonials from '@/components/home/TravelerTestimonials';
// import { sampleTestimonials, TESTIMONIALS_ARE_SAMPLES } from '@/lib/content/testimonials-demo';
import { destinations, destinationBySlug } from '@/lib/content/destinations';
import { art } from '@/lib/content/media';
import { publishedPackages } from '@/lib/content/packages';
import type { FeaturedPackage } from '@/components/home/FeaturedTravelPackages';
import { siteConfig } from '@/lib/content/site';
import { LOCALES, localeHref, tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
// import { BaliOfferModal } from '@/components/home/BaliOfferModal';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const HOME_META = {
  title: {
    ar: 'مدى للسياحة والسفر — رحلات ماليزيا وجنوب شرق آسيا',
    en: 'MADA Travel — Malaysia & Southeast Asia trips',
    fr: 'MADA Travel — Voyages en Malaisie et en Asie du Sud-Est',
  },
  description: {
    ar: 'مدى تنفّذ رحلات ماليزيا بنفسها، وتنظّم برامج إلى تايلاند وبالي وإندونيسيا وفيتنام وسنغافورة: فنادق وطيران وتنقلات وجولات، مع رد فوري عبر واتساب.',
    en: 'MADA runs its Malaysia trips itself and arranges programs across Thailand, Bali, Indonesia, Vietnam and Singapore: hotels, flights, transfers and tours, with immediate WhatsApp replies.',
    fr: 'MADA organise elle-même ses voyages en Malaisie et prépare des programmes en Thaïlande, à Bali, en Indonésie, au Vietnam et à Singapour : hôtels, vols, transferts et excursions, avec une réponse immédiate sur WhatsApp.',
  },
} satisfies Record<string, Record<Locale, string>>;

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return { ...pageMeta(locale, '', HOME_META.title[locale], HOME_META.description[locale]), title: { absolute: HOME_META.title[locale] } };
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const featured: FeaturedPackage[] = publishedPackages().map((p) => {
    const dest = destinationBySlug(p.destination)!;
    return {
      id: p.slug,
      href: localeHref(locale, `/packages/${p.slug}`),
      title: tr(p.title, locale),
      location: tr(dest.name, locale),
      days: p.days,
      nights: p.nights,
      travellers: p.travellers,
      description: tr(p.summary, locale),
      image: art.packageCover[p.slug] ?? '/hero/packages.webp',
      imageAlt: tr(p.title, locale),
      direct: dest.operation === 'direct',
      specialTag:
        p.slug === 'bali-special-offer-10-days'
          ? locale === 'ar'
            ? 'عرض خاص'
            : locale === 'fr'
              ? 'Offre Spéciale'
              : 'Special Offer'
          : undefined,
    };
  });

  return (
    <>
      <HomeHero locale={locale} />
      {/* <BaliOfferModal locale={locale} /> */}
      <FeaturedTravelPackages lang={locale} items={featured} />
      {/* <TravelerTestimonials lang={locale} items={sampleTestimonials[locale]} samples={TESTIMONIALS_ARE_SAMPLES} /> */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TravelAgency',
            name: tr(siteConfig.name, locale),
            alternateName: [siteConfig.name.ar, siteConfig.name.en],
            url: `${siteConfig.url}/${locale}`,
            logo: `${siteConfig.url}/brand/mada-logo-light.png`,
            areaServed: destinations.map((d) => d.name.en),
            availableLanguage: ['ar', 'en', 'fr'],
            ...(siteConfig.phone.pending ? {} : { telephone: siteConfig.phone.value }),
            ...(siteConfig.email.pending ? {} : { email: siteConfig.email.value }),
            sameAs: siteConfig.social.filter((x) => !x.pending && x.url).map((x) => x.url),
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'customer service',
              url: `https://wa.me/${siteConfig.whatsapp[0].number}`,
            },
          }),
        }}
      />
    </>
  );
}
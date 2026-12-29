import { HomeHero } from '@/components/home/HomeHero';
import FeaturedTravelPackages from '@/components/home/FeaturedTravelPackages';
import TravelerTestimonials from '@/components/home/TravelerTestimonials';
import { destinations, destinationBySlug } from '@/lib/content/destinations';
import { art } from '@/lib/content/media';
import { publishedPackages } from '@/lib/content/packages';
import type { FeaturedPackage } from '@/components/home/FeaturedTravelPackages';
import { siteConfig } from '@/lib/content/site';
import { LOCALES, localeHref, tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
// import { BaliOfferModal } from '@/components/home/BaliOfferModal';
import type { TravelerTestimonial } from '@/components/home/TravelerTestimonials';

const stories = [
  {
    id: 'fahad',
    ar: ['فهد', 'ماليزيا', 'تجربة عائلية منظمة جدًا في ماليزيا. الفنادق كانت قريبة من الأماكن السياحية والالتزام بمواعيد التنقلات والرد السريع على واتساب ريّحنا طول الرحلة.'],
    en: ['Fahad', 'Malaysia', 'A very well-organized family trip to Malaysia. The hotels were close to key attractions, and the punctual transfers and quick WhatsApp support made everything stress-free.'],
    fr: ['Fahad', 'Malaisie', 'Un voyage en famille très bien organisé en Malaisie. Les hôtels étaient bien situés et la ponctualité des transferts avec le suivi sur WhatsApp nous ont beaucoup rassurés.'],
  },
  {
    id: 'omar',
    ar: ['عمر', 'تايلاند', 'اختيارهم للفنادق والمنتجعات في تايلاند كان ممتاز ومناسب للي بيدور على راحة وخصوصية. كل تفصيلة كانت واضحة قبل ما نسافر.'],
    en: ['Omar', 'Thailand', 'Their selection of hotels and resorts in Thailand was spot-on for anyone looking for comfort and privacy. Every detail was clear before we flew.'],
    fr: ['Omar', 'Thaïlande', 'Leur sélection d’hôtels et de complexes en Thaïlande était parfaite pour le confort et l’intimité. Tout était clair avant notre départ.'],
  },
  {
    id: 'salem',
    ar: ['سالم', 'لنكاوي', 'الجولات في لنكاوي كانت مرتبة بدون استعجال، والسائقين محترمين ومواعيدهم دقيقة. أكيد هتكون مدى خيارنا الأول في السفرية الجاية.'],
    en: ['Salem', 'Langkawi', 'The tours in Langkawi were well-paced and never rushed, with polite and punctual drivers. MADA will definitely be our first choice for the next trip.'],
    fr: ['Salem', 'Langkawi', 'Les excursions à Langkawi étaient bien rythmées, avec des chauffeurs ponctuels et courtois. MADA sera sans hésiter notre premier choix pour le prochain voyage.'],
  },
  {
    id: 'rashid',
    ar: ['راشد', 'بالي', 'برنامج بالي جمع بين هدوء أوبود وجمال الطبيعة والشواطئ. التنظيم ممتاز والتعامل راقي من أول رسالة لحد العودة.'],
    en: ['Rashid', 'Bali', 'The Bali itinerary balanced the calm of Ubud with the beauty of the beaches. Excellent planning and smooth communication from start to finish.'],
    fr: ['Rachid', 'Bali', 'Le programme à Bali a parfaitement équilibré le calme d’Ubud et la beauté des plages. Organisation impeccable et communication fluide du début à la fin.'],
  },
  {
    id: 'karim',
    ar: ['كريم', 'بانكوك', 'كل الشكر لفريق مدى على ترتيب الرحلة وتوصياتهم للأماكن والمطاعم في بانكوك. حسينا إننا مسافرين مع حد فاهم تفاصيل المكان كويس.'],
    en: ['Karim', 'Bangkok', 'Thank you to the MADA team for arranging the trip and sharing great recommendations for Bangkok. It felt like traveling with someone who truly knows the destination.'],
    fr: ['Karim', 'Bangkok', 'Merci à l’équipe MADA pour l’organisation et les excellentes recommandations à Bangkok. On sentait un vrai accompagnement de terrain.'],
  },
];

function travelStories(locale: Locale): TravelerTestimonial[] {
  return stories.map((story) => {
    const [author, trip, quote] = story[locale];
    return { id: story.id, author, trip, quote, portrait: `/travelers/${story.id}.webp` };
  });
}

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
  return {
    ...pageMeta(locale, '', HOME_META.title[locale], HOME_META.description[locale]),
    title: { absolute: HOME_META.title[locale] },
  };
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
      <TravelerTestimonials lang={locale} items={travelStories(locale)} />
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
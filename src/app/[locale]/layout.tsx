import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Montserrat, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { LOCALES, dir, isSiteLocale, tr, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/content/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { WhatsAppDock } from '@/components/layout/WhatsAppDock';
import { ShortlistProvider } from '@/components/packages/Shortlist';
import { buildSearchIndex } from '@/lib/search';
import { ui } from '@/lib/ui';
import { INTRO_HEAD_SCRIPT } from '@/components/loading/intro-config';
import { IntroGate } from '@/components/loading/IntroGate';
import { NavigationMarker } from '@/components/layout/NavigationMarker';
import '@/app/globals.css';


const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' });
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plex-arabic',
  display: 'swap',
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const siteMeta = {
  title: {
    ar: 'مدى للسياحة والسفر — ماليزيا وجنوب شرق آسيا',
    en: 'MADA Travel — Malaysia & Southeast Asia',
    fr: 'MADA Travel — Malaisie et Asie du Sud-Est',
  },
  description: {
    ar: 'مدى شركة سياحة وسفر تشغّل رحلاتها في ماليزيا مباشرة، وتصمم برامج إلى تايلاند وبالي وإندونيسيا وفيتنام وسنغافورة. فنادق وطيران ونقل وجولات، والحجز عبر واتساب.',
    en: 'MADA Travel operates trips in Malaysia directly and designs programs across Thailand, Bali, Indonesia, Vietnam and Singapore. Hotels, flights, transport and tours, booked on WhatsApp.',
    fr: 'MADA Travel organise directement ses voyages en Malaisie et conçoit des programmes en Thaïlande, à Bali, en Indonésie, au Vietnam et à Singapour. Hôtels, vols, transferts et excursions, réservés sur WhatsApp.',
  },
  ogLocale: { ar: 'ar_AR', en: 'en_GB', fr: 'fr_FR' },
} satisfies Record<string, Record<Locale, string>>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l: Locale = isSiteLocale(locale) ? locale : 'ar';
  const title = siteMeta.title[l];
  const description = siteMeta.description[l];
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: l === 'ar' ? '%s · مدى للسياحة والسفر' : '%s · MADA Travel' },
    description,
    applicationName: tr(siteConfig.name, l),
    // Canonical and hreflang are set per page (lib/seo.ts pageMeta), never inherited from here.
    openGraph: {
      type: 'website',
      siteName: tr(siteConfig.name, l),
      locale: siteMeta.ogLocale[l],
      alternateLocale: (Object.keys(siteMeta.ogLocale) as Locale[]).filter((x) => x !== l).map((x) => siteMeta.ogLocale[x]),
      title,
      description,
      images: [{ url: '/photos/default.webp', width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/photos/default.webp'] },
    icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico' }], apple: '/apple-icon.png' },
  };
}

export const viewport: Viewport = {
  themeColor: '#031934',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSiteLocale(locale)) notFound();
  const index = buildSearchIndex();

  return (
    <html lang={locale} dir={dir(locale)} className={`${montserrat.variable} ${plexArabic.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS availability so reveal animations never hide content for no-JS visitors. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Decides before first paint whether the first-visit intro (home page) may show. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_HEAD_SCRIPT }} />
      </head>
      <body className="site min-h-dvh overflow-x-clip">
        {/* First-visit animated logo. Only plays when the head script marked the document (home page, first visit). */}
        <IntroGate />
        <NavigationMarker />
        <ShortlistProvider>
          <Header locale={locale} />
          <main id="main">{children}</main>
          <Footer locale={locale} />
          <SearchOverlay locale={locale} index={index} />
          <WhatsAppDock locale={locale} />
        </ShortlistProvider>
      </body>
    </html>
  );
}

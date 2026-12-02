import type { Metadata } from 'next';
import Link from 'next/link';
import { BuildTripLink } from '@/components/ui/BuildTripLink';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BusFront, Check, Clock, Coins, Headphones, PlaneLanding, UsersRound } from 'lucide-react';
import FAQ, { type FaqItem } from '@/components/home/FAQ';
import { PlaceExplorer } from '@/components/destinations/PlaceExplorer';
import { PackageCard } from '@/components/packages/PackageCard';
import { InternalHero } from '@/components/ui/InternalHero';
import { DestinationGallery } from '@/components/destinations/DestinationGallery';
import { LocalTime } from '@/components/ui/LocalTime';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WaButton } from '@/components/ui/WaButton';
import { art, photoById } from '@/lib/content/media';
import { destinations as rawDestinations, destinationBySlug } from '@/lib/content/destinations';
import { publishedPackages } from '@/lib/content/packages';
import type { DestinationSlug } from '@/lib/content/types';
import { LOCALES, localeHref, tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { ui } from '@/lib/ui';

type Tri = { ar: string; en: string; fr: string };

/** Destinations where Arabic-speaking drivers are confirmed (client brief). */
const ARABIC_DRIVERS: DestinationSlug[] = ['malaysia', 'bali'];

const t = {
  general: { ar: 'نظرة عامة', en: 'OVERVIEW', fr: 'APERÇU' },
  overviewTitle: { ar: 'تعرّف على الوجهة', en: 'Get to know the destination', fr: 'Découvrir la destination' },
  atGlance: { ar: 'معلومات سريعة', en: 'At a glance', fr: 'En bref' },
  regions: { ar: 'المناطق', en: 'Regions', fr: 'Régions' },
  gallery: { ar: 'صور من الوجهة', en: 'Photos', fr: 'Photos' },
  places: { ar: 'أبرز الأماكن', en: 'Places to see', fr: 'Lieux à voir' },
  placesLede: { ar: 'ابحث عن مكان أو صفِّ الأماكن حسب النوع والمنطقة.', en: 'Search for a place, or filter by type and region.', fr: 'Cherchez un lieu ou filtrez par type et par région.' },
  experiences: { ar: 'تجارب وأنشطة', en: 'Experiences', fr: 'Expériences' },
  madaEyebrowPartner: { ar: 'مع شركائنا المحليين', en: 'WITH OUR LOCAL PARTNERS', fr: 'AVEC NOS PARTENAIRES LOCAUX' },
  madaHere: { ar: 'ما ترتّبه مدى هنا', en: 'What MADA arranges here', fr: 'Ce que MADA organise ici' },
  directNote: {
    ar: 'رحلات ماليزيا ينفّذها فريق مدى بنفسه على أرض الواقع، من الاستقبال في المطار حتى يوم المغادرة.',
    en: 'Our own team runs Malaysia trips on the ground, from the airport welcome to departure day.',
    fr: 'Notre propre équipe organise les voyages en Malaisie sur place, de l’accueil à l’aéroport jusqu’au jour du départ.',
  },
  partnerNote: {
    ar: 'نحجز الفنادق والطيران مباشرة، وتُنفَّذ الخدمات الأرضية مع شركاء محليين موثوقين، ويتابع فريق مدى رحلتك معهم.',
    en: 'We book hotels and flights directly; ground services are run with trusted local partners, and the MADA team follows your trip with them.',
    fr: 'Nous réservons directement hôtels et vols ; les services sur place sont assurés avec des partenaires locaux de confiance, et l’équipe MADA suit votre voyage avec eux.',
  },
  arabicDriver: { ar: 'سائقون يتحدثون العربية', en: 'Arabic-speaking drivers', fr: 'Chauffeurs arabophones' },
  support: { ar: 'دعم بالعربية على مدار 24 ساعة', en: '24/7 support in Arabic', fr: 'Assistance en arabe 24h/24' },
  welcome: { ar: 'استقبال وتوديع من المطار', en: 'Airport welcome & drop-off', fr: 'Accueil et transfert aéroport' },
  transportTitle: { ar: 'خيارات التنقل', en: 'Getting around with MADA', fr: 'Vos transports avec MADA' },
  transport: {
    ar: 'سيارات حتى 7 ركاب، وVIP حتى 10، وفانات حتى 14، وحافلات حتى 44 راكباً.',
    en: 'Cars for up to 7 passengers, VIP vehicles up to 10, vans up to 14 and buses up to 44.',
    fr: 'Voitures jusqu’à 7 passagers, véhicules VIP jusqu’à 10, vans jusqu’à 14 et bus jusqu’à 44.',
  },
  fleetLink: { ar: 'تعرّف على السيارات', en: 'See the vehicles', fr: 'Voir les véhicules' },
  programs: { ar: 'البرامج المتاحة', en: 'Available programs', fr: 'Circuits disponibles' },
  noPrograms: {
    ar: 'لا توجد برامج جاهزة لهذه الوجهة بعد. نصمم لك برنامجاً كاملاً خلال 24 ساعة.',
    en: 'There are no ready-made programs for this destination yet. We can design a complete one for you within 24 hours.',
    fr: 'Il n’y a pas encore de circuit prêt pour cette destination. Nous pouvons vous en préparer un complet sous 24 heures.',
  },
  ask: { ar: 'اسأل عن', en: 'Ask about', fr: 'Se renseigner sur' },
  customCta: { ar: 'اطلب برنامجاً مخصصاً', en: 'Request a custom program', fr: 'Demander un programme sur mesure' },
  next: { ar: 'الوجهة التالية', en: 'Next destination', fr: 'Destination suivante' },
  faqEyebrow: { ar: 'أسئلة عن الوجهة', en: 'DESTINATION QUESTIONS', fr: 'QUESTIONS SUR LA DESTINATION' },
  faqTitle: { ar: 'قبل السفر إلى', en: 'Before you travel to', fr: 'Préparer votre voyage :' },
  faqDescription: { ar: 'معلومات عامة تساعدك على التخطيط. نؤكد التفاصيل الخاصة برحلتك عند الحجز.', en: 'General information to help you plan. We confirm the details of your own trip at booking.', fr: 'Des informations générales pour vous aider à préparer votre voyage. Nous confirmons les détails à la réservation.' },
  qHalal: { ar: 'هل الطعام الحلال متوفر؟', en: 'Is halal food easy to find?', fr: 'Trouve-t-on facilement de la nourriture halal ?' },
  qClimate: { ar: 'كيف يكون الطقس؟', en: 'What is the weather like?', fr: 'Quel temps fait-il ?' },
  qAround: { ar: 'كيف نتنقل هناك؟', en: 'How do we get around?', fr: 'Comment se déplacer ?' },
  qDriver: { ar: 'هل يتوفر سائق يتحدث العربية؟', en: 'Is there an Arabic-speaking driver?', fr: 'Y a-t-il un chauffeur arabophone ?' },
  aDriverYes: { ar: 'نعم، نوفر سائقين يتحدثون العربية في هذه الوجهة، ودعمنا بالعربية متاح على مدار 24 ساعة.', en: 'Yes, Arabic-speaking drivers are available here, and our Arabic-speaking support is available 24/7.', fr: 'Oui, des chauffeurs arabophones sont disponibles ici, et notre assistance en arabe est joignable 24h/24.' },
  aDriverNo: { ar: 'السائقون الذين يتحدثون العربية متاحون حالياً في ماليزيا وبالي. في هذه الوجهة يبقى دعمنا بالعربية معك على مدار 24 ساعة.', en: 'Arabic-speaking drivers are currently available in Malaysia and Bali. Here, our Arabic-speaking support stays with you 24/7.', fr: 'Les chauffeurs arabophones sont actuellement disponibles en Malaisie et à Bali. Ici, notre assistance en arabe reste joignable 24h/24.' },
  aroundSuffix: { ar: 'ومع مدى تتنقل بسيارة خاصة مع سائق حسب برنامجك.', en: 'With MADA, you travel by private car with a driver, following your program.', fr: 'Avec MADA, vous vous déplacez en voiture privée avec chauffeur, selon votre programme.' },
  labels: {
    capital: { ar: 'العاصمة', en: 'Capital', fr: 'Capitale' },
    currency: { ar: 'العملة', en: 'Currency', fr: 'Monnaie' },
    languages: { ar: 'اللغة', en: 'Language', fr: 'Langue' },
    timeZone: { ar: 'التوقيت', en: 'Time zone', fr: 'Fuseau horaire' },
    emergency: { ar: 'الطوارئ', en: 'Emergency', fr: 'Urgences' },
    plugs: { ar: 'المقابس', en: 'Plugs', fr: 'Prises' },
  },
};

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => rawDestinations.map((d) => ({ locale, slug: d.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const raw = destinationBySlug(slug);
  if (!raw) return {};
  const d = raw;
  const overview = tr(d.overview, locale);
  return pageMeta(locale, `/destinations/${slug}`, tr(d.name, locale), `${tr(d.tagline, locale)}. ${overview.length > 130 ? `${overview.slice(0, 130)}…` : overview}`, art.destination[d.slug].hero);
}

export default async function DestinationPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const raw = destinationBySlug(slug);
  if (!raw) notFound();
  const d = raw;
  const L = (v: Tri) => v[locale];
  const x = (v: { ar: string; en: string; fr: string }) => tr(v, locale);
  const isArabic = locale === 'ar';
  const Arrow = isArabic ? ArrowLeft : ArrowRight;
  const isDirect = d.operation === 'direct';
  const name = x(d.name);
  const media = art.destination[d.slug];
  const hero = photoById(media.hero);
  const gallery = media.gallery.map((id) => photoById(id)).filter((p): p is NonNullable<typeof p> => !!p);
  const pkgs = publishedPackages().filter((p) => p.destination === d.slug);
  const ordered = [...rawDestinations].sort((a, b) => a.priority - b.priority);
  const next = ordered[(ordered.findIndex((o) => o.slug === d.slug) + 1) % ordered.length];
  const hasArabicDriver = ARABIC_DRIVERS.includes(d.slug);

  const madaPoints = [
    { icon: PlaneLanding, text: L(t.welcome) },
    { icon: Headphones, text: L(t.support) },
    ...(hasArabicDriver ? [{ icon: UsersRound, text: L(t.arabicDriver) }] : []),
  ];

  const faq: FaqItem[] = [
    { id: 'halal', question: L(t.qHalal), answer: x(d.practical.halalFood) },
    { id: 'climate', question: L(t.qClimate), answer: x(d.practical.climate) },
    { id: 'around', question: L(t.qAround), answer: `${x(d.practical.gettingAround)} ${L(t.aroundSuffix)}` },
    { id: 'driver', question: L(t.qDriver), answer: hasArabicDriver ? L(t.aDriverYes) : L(t.aDriverNo) },
  ];

  const glance = (Object.keys(t.labels) as (keyof typeof t.labels)[]).map((k) => ({
    label: L(t.labels[k]),
    value: k === 'timeZone' ? x(d.practical.timeZoneLabel) : x(d.practical[k]),
  }));

  return (
    <div className="bg-white text-mada-navy">
      <InternalHero
        locale={locale}
        eyebrow={L(t.general)}
        title={name}
        lede={x(d.tagline)}
        image={hero?.src ?? '/photos/th-phangnga.jpg'}
        imageAlt={hero ? x(hero.alt) : ''}
        objectPosition={hero?.focal ?? 'center'}
        sections={[
          { id: 'overview', label: L(t.general) },
          { id: 'mada-h', label: L(t.madaHere) },
          { id: 'prog-h', label: L(t.programs) },
          { id: 'places-h', label: L(t.places) },
          { id: 'faq', label: L(t.faqEyebrow) },
        ]}
        breadcrumb={
          <nav aria-label="breadcrumb">
            <Link href={localeHref(locale, '/destinations')} className="hover:text-mada-cyan">
              {tr(ui.nav.destinations, locale)}
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
        }
      />

      {/* Overview */}
      <section id="overview" className="scroll-mt-24 py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={L(t.general)} title={L(t.overviewTitle)} />
            <p className="mt-6 text-lg leading-9 text-mada-navy">{x(d.overview)}</p>
            <h3 className="mt-12 text-sm font-semibold text-slate">{L(t.regions)}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {d.regions.map((r, i) => (
                <li key={r.name.en} className="flex gap-4 rounded-2xl bg-mist p-4">
                  <span className="num pt-1 text-xs font-semibold text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-semibold">{x(r.name)}</span>
                    <span className="text-sm leading-6 text-slate">{x(r.note)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="glance-h">
            <div className="rounded-3xl border border-line p-6 lg:sticky lg:top-28">
              <h2 id="glance-h" className="text-lg font-semibold">
                {L(t.atGlance)}
              </h2>
              <dl className="mt-4 divide-y divide-line text-sm">
                {glance.map((g) => (
                  <div key={g.label} className="grid grid-cols-[7rem_1fr] gap-4 py-3">
                    <dt className="text-slate">{g.label}</dt>
                    <dd className="font-medium">{g.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length > 0 && (
        <section aria-label={L(t.gallery)} className="pb-20 lg:pb-32">
          <div className="shell">
            <DestinationGallery
              label={L(t.gallery)}
              photos={gallery.map((p) => ({ id: p.id, src: p.src, alt: x(p.alt), focal: p.focal }))}
            />
          </div>
        </section>
      )}

  

      {/* Programs */}
      <section aria-labelledby="prog-h" className="bg-sand py-20 sm:py-28">
        <div className="shell">
          <SectionHeading title={L(t.programs)} id="prog-h" />
          {pkgs.length ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pkgs.map((p) => {
                const pkgCover = art.packageCover[p.slug];
                const fallbackPhoto = photoById(media.hero);
                const cover = pkgCover
                  ? { src: pkgCover, alt: x(p.title) }
                  : fallbackPhoto
                    ? { src: fallbackPhoto.src, alt: x(fallbackPhoto.alt) }
                    : undefined;
                return <PackageCard key={p.slug} pkg={p} locale={locale} destinationName={name} cover={cover} />;
              })}
            </div>
          ) : (
            <div className="mt-8 max-w-2xl rounded-3xl bg-white p-7">
              <p className="text-lg leading-8 text-slate">{L(t.noPrograms)}</p>
              <Link href={`${localeHref(locale, '/plan')}?destination=${d.slug}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-deep hover:underline">
                {L(t.customCta)} <Arrow size={16} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Places */}
      <section aria-labelledby="places-h" className="py-20 sm:py-28">
        <div className="shell">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading title={L(t.places)} lede={L(t.placesLede)} id="places-h" />
            <div>
              <p className="text-xs font-semibold text-slate">{L(t.experiences)}</p>
              <ul className="mt-2 flex max-w-lg flex-wrap gap-2">
                {d.activities.map((a) => (
                  <li key={a.en} className="rounded-full bg-mist px-3 py-1 text-sm text-mada-navy">
                    {x(a)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <PlaceExplorer places={d.attractions} locale={locale} />
        </div>
      </section>

      <FAQ lang={locale} items={faq} heading={{ eyebrow: L(t.faqEyebrow), title: L(t.faqTitle), accent: name, description: L(t.faqDescription) }} />

      {/* Next destination */}
      <Link href={localeHref(locale, `/destinations/${next.slug}`)} className="group block bg-brand-depth-alt py-14 text-white">
        <div className="shell flex items-center justify-between gap-6">
          <span className="meta text-white/70">{L(t.next)}</span>
          <span className="inline-flex items-center gap-4 text-4xl font-semibold tracking-tight transition-colors group-hover:text-mada-cyan md:text-6xl">
            {x(next.name)}
            <Arrow size={32} aria-hidden="true" />
          </span>
        </div>
      </Link>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TouristDestination',
            name,
            description: x(d.overview),
            geo: { '@type': 'GeoCoordinates', latitude: d.coords.lat, longitude: d.coords.lng },
            includesAttraction: d.attractions.map((a) => ({ '@type': 'TouristAttraction', name: x(a.name) })),
          }),
        }}
      />
    </div>
  );
}
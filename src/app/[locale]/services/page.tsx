import type { Metadata } from 'next';
import {
  CalendarClock,
  Compass,
  Hotel,
  Luggage,
  Plane,
  Ticket,
} from 'lucide-react';
import FAQ from '@/components/home/FAQ';
import { FleetSection } from '@/components/services/FleetSection';
import { BuildTripLink } from '@/components/ui/BuildTripLink';
import { InternalHero } from '@/components/ui/InternalHero';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WaButton } from '@/components/ui/WaButton';
import { localeHref, tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { ui } from '@/lib/ui';

const ICONS = [Hotel, Plane, Ticket, Luggage, Compass, CalendarClock];

const copy = {
  ar: {
    metaTitle: 'الخدمات',
    metaDescription:
      'حجز الفنادق وتذاكر الطيران، وتذاكر الأماكن السياحية، والاستقبال من المطار، والجولات، والبرامج المخصصة خلال 24 ساعة، وسيارات وحافلات حتى 44 راكباً.',
    heroEyebrow: 'خدمات مدى',
    heroTitle: 'كل ما تحتاجه',
    heroAccent: 'لرحلتك في مكان واحد.',
    heroDescription:
      'من حجز الفندق وتذكرة الطيران إلى الجولات والتنقلات بسيارة خاصة. نرتّب التفاصيل كلها، وتتابع معنا عبر واتساب.',
    explore: 'اكتشف خدماتنا',
    servicesEyebrow: 'الخدمات',
    servicesTitle: 'اختر ما تحتاجه، أو اطلب الرحلة كاملة.',
    servicesSubtitle:
      'كل خدمة يمكن حجزها وحدها، أو ضمن برنامج متكامل نجهّزه لك.',
    enquire: 'استفسر',
    services: [
      {
        num: '01',
        title: 'حجز الفنادق',
        desc: 'تعاقدات مباشرة مع الفنادق، وخيارات تناسب ميزانيتك.',
      },
      {
        num: '02',
        title: 'تذاكر الطيران',
        desc: 'رحلات دولية وداخلية حسب وجهتك ومواعيدك.',
      },
      {
        num: '03',
        title: 'تذاكر الأماكن السياحية',
        desc: 'تذاكر المعالم ومدن الألعاب والأنشطة، مع تخفيضات على أماكن مختارة.',
      },
      {
        num: '04',
        title: 'الاستقبال والتوديع',
        desc: 'مندوب ينتظرك في المطار بلافتة باسمك، وتوصيل مريح يوم المغادرة.',
      },
      {
        num: '05',
        title: 'الجولات السياحية',
        desc: 'جولات يومية بسيارة خاصة، وسائقون يتحدثون العربية في ماليزيا وبالي.',
      },
      {
        num: '06',
        title: 'برنامج مخصص لك',
        desc: 'أرسل تواريخك وعدد المسافرين واهتماماتك، ونجهّز برنامجك خلال 24 ساعة.',
      },
    ],
    faqNavLabel: 'أسئلة عن الخدمات',
  },
  en: {
    metaTitle: 'Services',
    metaDescription:
      'Hotel and flight bookings, attraction tickets, airport transfers, tours and custom programs within 24 hours, plus cars, vans and buses for up to 44 passengers.',
    heroEyebrow: 'MADA SERVICES',
    heroTitle: 'Everything for your trip',
    heroAccent: 'in one place.',
    heroDescription:
      'From your hotel and flights to tours and private transfers. We arrange the details, and you follow everything with us on WhatsApp.',
    explore: 'Explore our services',
    servicesEyebrow: 'SERVICES',
    servicesTitle: 'Pick what you need, or ask for the whole trip.',
    servicesSubtitle:
      'Book any service on its own, or as part of a complete program we prepare for you.',
    enquire: 'Enquire',
    services: [
      {
        num: '01',
        title: 'Hotel bookings',
        desc: 'Direct hotel contracts and options to suit your budget.',
      },
      {
        num: '02',
        title: 'Flights',
        desc: 'International and domestic flights around your dates.',
      },
      {
        num: '03',
        title: 'Attraction tickets',
        desc: 'Tickets for landmarks, theme parks and activities, with discounts on selected attractions.',
      },
      {
        num: '04',
        title: 'Airport welcome & drop-off',
        desc: 'A representative waits for you with a name sign, and a comfortable transfer on departure day.',
      },
      {
        num: '05',
        title: 'Sightseeing tours',
        desc: 'Day tours by private car, with Arabic-speaking drivers in Malaysia and Bali.',
      },
      {
        num: '06',
        title: 'A program made for you',
        desc: 'Send your dates, group size and interests, and we prepare your program within 24 hours.',
      },
    ],
    faqNavLabel: 'SERVICE QUESTIONS',
  },
  fr: {
    metaTitle: 'Services',
    metaDescription:
      'Réservation d’hôtels et de vols, billets d’attractions, transferts aéroport, excursions et programmes sur mesure en 24 heures, avec voitures, vans et bus jusqu’à 44 passagers.',
    heroEyebrow: 'LES SERVICES MADA',
    heroTitle: 'Tout votre voyage',
    heroAccent: 'au même endroit.',
    heroDescription:
      'De l’hôtel et des vols aux excursions et transferts privés. Nous organisons les détails, et vous suivez tout avec nous sur WhatsApp.',
    explore: 'Découvrir nos services',
    servicesEyebrow: 'SERVICES',
    servicesTitle: 'Choisissez un service, ou confiez-nous tout le voyage.',
    servicesSubtitle:
      'Chaque service peut être réservé seul ou dans un programme complet que nous préparons pour vous.',
    enquire: 'Se renseigner',
    services: [
      {
        num: '01',
        title: 'Réservation d’hôtels',
        desc: 'Des contrats directs avec les hôtels et des options adaptées à votre budget.',
      },
      {
        num: '02',
        title: 'Billets d’avion',
        desc: 'Vols internationaux et intérieurs selon vos dates.',
      },
      {
        num: '03',
        title: 'Billets d’attractions',
        desc: 'Billets pour les sites, parcs d’attractions et activités, avec des réductions sur une sélection de sites.',
      },
      {
        num: '04',
        title: 'Accueil et transfert aéroport',
        desc: 'Un représentant vous attend avec une pancarte à votre nom, et un transfert confortable le jour du départ.',
      },
      {
        num: '05',
        title: 'Excursions',
        desc: 'Des excursions en voiture privée, avec chauffeurs arabophones en Malaisie et à Bali.',
      },
      {
        num: '06',
        title: 'Un programme pour vous',
        desc: 'Envoyez vos dates, le nombre de voyageurs et vos envies : votre programme est prêt sous 24 heures.',
      },
    ],
    faqNavLabel: 'QUESTIONS SUR NOS SERVICES',
  },
} satisfies Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    heroEyebrow: string;
    heroTitle: string;
    heroAccent: string;
    heroDescription: string;
    explore: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSubtitle: string;
    enquire: string;
    services: { num: string; title: string; desc: string }[];
    faqNavLabel: string;
  }
>;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = copy[locale];
  return pageMeta(locale, '/services', t.metaTitle, t.metaDescription, 'services');
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const isArabic = locale === 'ar';
  const t = copy[locale];

  return (
    <div className="bg-mist text-mada-navy">
      <InternalHero
        locale={locale}
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
        accent={t.heroAccent}
        lede={t.heroDescription}
        image="/hero/services.webp"
        mirror={isArabic}
        action={{ href: '#services-list', label: t.explore }}
        sections={[
          { id: 'services-list', label: t.servicesEyebrow },
          {
            id: 'fleet',
            label: { ar: 'السيارات', en: 'Vehicles', fr: 'Véhicules' }[locale],
          },
          { id: 'faq', label: t.faqNavLabel },
        ]}
      />

      <section
        id="services-list"
        className="scroll-mt-24 bg-white py-20 md:py-28"
      >
        <div className="shell">
          <SectionHeading
            eyebrow={t.servicesEyebrow}
            title={t.servicesTitle}
            lede={t.servicesSubtitle}
          />

          <Reveal
            mode="stagger"
            className="mt-12 divide-y divide-line border-y border-line"
          >
            {t.services.map((item, i) => {
              const Icon = ICONS[i];
              return (
                <div
                  key={item.num}
                  className="grid items-center gap-4 py-7 md:grid-cols-12 md:gap-6"
                >
                  <div className="flex items-center gap-4 md:col-span-5">
                    <span className="num text-xs font-semibold text-gold-deep">
                      {item.num}
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-cyan-deep">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-bold text-mada-navy">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-7 text-slate md:col-span-5">
                    {item.desc}
                  </p>
                  <div className="flex md:col-span-2 md:justify-end">
                    {i === 5 ? (
                      <BuildTripLink
                        href={localeHref(locale, '/plan')}
                        rtl={locale === 'ar'}
                        className="w-full justify-between md:w-auto"
                      >
                        {tr(ui.nav.plan, locale)}
                      </BuildTripLink>
                    ) : (
                      <WaButton
                        locale={locale}
                        heading={`${tr(ui.wa.greeting, locale)} ${item.title}`}
                        variant="outline"
                        className="h-11 w-full justify-center rounded-full px-5 text-sm md:w-auto"
                      >
                        <span>{t.enquire}</span>
                      </WaButton>
                    )}
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <FleetSection locale={locale} />

      <FAQ lang={locale} backgroundImage="/photos/travel.webp" />
    </div>
  );
}
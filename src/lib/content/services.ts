import type { Language } from './types';

const t = (ar: string, en: string, fr: string): Language => ({ ar, en, fr });

export interface ServiceItem {
  id: string;
  title: Language;
  body: Language;
  route: 'sales' | 'custom';
}

export interface ServiceGroup {
  id: 'stay-fly' | 'tourism' | 'transport';
  index: string;
  title: Language;
  lead: Language;
  items: ServiceItem[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: 'stay-fly',
    index: '01',
    title: t('الإقامة والطيران', 'Stays & flights', 'Séjours et vols'),
    lead: t(
      'نحجز الفنادق والفلل وتذاكر الطيران مباشرة، دون وسطاء.',
      'We book hotels, villas and flights directly, with no middlemen.',
      'Nous réservons hôtels, villas et vols en direct, sans intermédiaire.',
    ),
    items: [
      {
        id: 'hotels',
        route: 'sales',
        title: t('حجوزات الفنادق', 'Hotel reservations', 'Réservations d’hôtels'),
        body: t(
          'فنادق ومنتجعات وفلل بمسابح خاصة، بفئات مختلفة تناسب ميزانيتك.',
          'Hotels, resorts and private-pool villas across categories to suit your budget.',
          'Hôtels, complexes et villas avec piscine privée selon votre budget.',
        ),
      },
      {
        id: 'intl-flights',
        route: 'sales',
        title: t('تذاكر الطيران الدولي', 'International flights', 'Vols internationaux'),
        body: t(
          'حجز رحلاتك من بلدك إلى وجهتك والعودة.',
          'Your flights from home to your destination and back.',
          'Vos vols aller-retour depuis votre pays vers votre destination.',
        ),
      },
      {
        id: 'domestic-flights',
        route: 'sales',
        title: t('تذاكر الطيران الداخلي', 'Domestic flights', 'Vols intérieurs'),
        body: t(
          'رحلات بين المدن والجزر مثل كوالالمبور ولنكاوي وبينانج، وبوكيت وبانكوك.',
          'Hops between cities and islands, such as Kuala Lumpur, Langkawi and Penang, or Phuket and Bangkok.',
          'Liaisons entre villes et îles, comme Kuala Lumpur, Langkawi et Penang, ou Phuket et Bangkok.',
        ),
      },
    ],
  },
  {
    id: 'tourism',
    index: '02',
    title: t('السياحة والبرامج', 'Tours & programs', 'Excursions et programmes'),
    lead: t(
      'من تذكرة معلم واحد إلى برنامج متكامل مصمم لك.',
      'From a single attraction ticket to a complete program designed for you.',
      'D’un simple billet d’entrée à un programme complet conçu pour vous.',
    ),
    items: [
      {
        id: 'tickets',
        route: 'sales',
        title: t('تذاكر دخول المعالم السياحية', 'Attraction tickets', 'Billets d’attractions'),
        body: t(
          'تذاكر المعالم ومدن الألعاب والتلفريك.',
          'Tickets for landmarks, theme parks and cable cars.',
          'Billets pour sites emblématiques, parcs d’attractions et téléphériques.',
        ),
      },
      {
        id: 'tours',
        route: 'sales',
        title: t('جولات سياحية منظمة', 'Organised sightseeing tours', 'Visites organisées'),
        body: t(
          'جولات يومية بسيارة خاصة إلى أبرز معالم كل مدينة.',
          'Day tours by private car to each city’s highlights.',
          'Excursions à la journée en voiture privée vers les incontournables de chaque ville.',
        ),
      },
      {
        id: 'custom',
        route: 'custom',
        title: t('برامج سياحية متكاملة حسب الطلب', 'Complete custom programs', 'Programmes sur mesure'),
        body: t(
          'أخبرنا بتواريخك وعدد المسافرين واهتماماتك، ونجهّز لك برنامجاً كاملاً خلال 24 ساعة.',
          'Tell us your dates, group and interests, and we prepare a complete program within 24 hours.',
          'Indiquez vos dates, votre groupe et vos envies : nous préparons un programme complet sous 24 heures.',
        ),
      },
    ],
  },
  {
    id: 'transport',
    index: '03',
    title: t('النقل', 'Transport', 'Transport'),
    lead: t(
      'أسطول يناسب الأزواج والعائلات والمجموعات.',
      'A fleet for couples, families and groups.',
      'Une flotte adaptée aux couples, familles et groupes.',
    ),
    items: [
      {
        id: 'airport',
        route: 'sales',
        title: t('الاستقبال والتوديع من المطار', 'Airport pickup & drop-off', 'Accueil et transfert aéroport'),
        body: t(
          'مندوب باسمك في صالة الوصول وسيارة خاصة إلى مكان إقامتك.',
          'A representative with your name at arrivals and a private car to your stay.',
          'Un accueil nominatif aux arrivées et une voiture privée jusqu’à votre hébergement.',
        ),
      },
      {
        id: 'private-car',
        route: 'sales',
        title: t('سيارات خاصة مع سائق', 'Private cars with driver', 'Voitures privées avec chauffeur'),
        body: t(
          'للجولات اليومية والتنقل بين المدن.',
          'For day tours and intercity travel.',
          'Pour les visites journalières et les trajets entre villes.',
        ),
      },
      {
        id: 'groups',
        route: 'sales',
        title: t('نقل المجموعات', 'Group transport', 'Transport de groupes'),
        body: t(
          'فانات وحافلات بأسعار تنافسية للمجموعات.',
          'Vans and buses at competitive group rates.',
          'Vans et bus à des tarifs groupe compétitifs.',
        ),
      },
    ],
  },
];

export interface VehicleClass {
  id: string;
  name: Language;
  bestFor: Language;
  /** Maximum passengers, as confirmed by the client. */
  seats: number;
}

/** Confirmed vehicle classes (client brief). Shown on /services (components/services/FleetSection). */
export const fleet: VehicleClass[] = [
  {
    id: 'regular',
    name: t('سيارات عادية', 'Regular cars', 'Voitures standard'),
    bestFor: t('الأزواج والعائلات الصغيرة', 'Couples and small families', 'Couples et petites familles'),
    seats: 7,
  },
  {
    id: 'vip',
    name: t('سيارات VIP', 'VIP vehicles', 'Véhicules VIP'),
    bestFor: t('الرحلات الخاصة والمناسبات', 'Private trips and special occasions', 'Voyages privés et occasions spéciales'),
    seats: 10,
  },
  {
    id: 'vans',
    name: t('فانات', 'Vans', 'Vans'),
    bestFor: t('العائلات الكبيرة والمجموعات الصغيرة', 'Large families and small groups', 'Grandes familles et petits groupes'),
    seats: 14,
  },
  {
    id: 'buses',
    name: t('حافلات المجموعات', 'Group buses', 'Bus de groupe'),
    bestFor: t('المجموعات والوكالات', 'Groups and agencies', 'Groupes et agences'),
    seats: 44,
  },
];
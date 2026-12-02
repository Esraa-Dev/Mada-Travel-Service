import { destinations } from './content/destinations';
import { publishedPackages } from './content/packages';
import { guides } from './content/guides';
import type { Language } from './content/types';
import { tr } from './i18n';

export interface SearchItem {
  kind: 'destination' | 'package' | 'place' | 'guide' | 'page';
  title: Language;
  hint: Language;
  href: string; // locale-less path, e.g. "/packages/x"
  keywords: string;
}

const pages: SearchItem[] = [
  { kind: 'page', title: { ar: 'البرامج السياحية', en: 'Travel packages', fr: 'Circuits' }, hint: { ar: 'برامج جاهزة بكل تفاصيلها', en: 'Ready-made trips, every detail included', fr: 'Des voyages prêts, tout en détail' }, href: '/packages', keywords: 'packages programs tours برامج باقات circuits' },
  { kind: 'page', title: { ar: 'تعاون معنا', en: 'Partner with us', fr: 'Devenir partenaire' }, hint: { ar: 'لوكالات السفر والشركات', en: 'For travel agencies and companies', fr: 'Pour les agences de voyages et entreprises' }, href: '/partners', keywords: 'b2b agency partner company وكالة شركات شراكة agence partenaire' },
  { kind: 'page', title: { ar: 'صمّم برنامجك', en: 'Build your trip', fr: 'Créer votre voyage' }, hint: { ar: 'اختر المدن والفنادق والجولات وشاهد برنامجك يوماً بيوم', en: 'Pick cities, hotels and tours and see your day-by-day program', fr: 'Villes, hôtels et excursions, avec votre programme jour par jour' }, href: '/plan', keywords: 'custom program builder itinerary برنامج مخصص صمم رحلة sur mesure programme' },
  { kind: 'page', title: { ar: 'الخدمات والسيارات', en: 'Services & vehicles', fr: 'Services et véhicules' }, hint: { ar: 'فنادق، طيران، تنقلات، جولات', en: 'Hotels, flights, transport, tours', fr: 'Hôtels, vols, transports, excursions' }, href: '/services', keywords: 'hotel flight airport van bus car فندق طيران مطار فان حافلة سيارة hôtel vol voiture' },
  { kind: 'page', title: { ar: 'طريقة الحجز', en: 'How to book', fr: 'Comment réserver' }, hint: { ar: 'الخطوات والأسئلة الشائعة', en: 'Steps & FAQ', fr: 'Étapes et questions fréquentes' }, href: '/how-to-book', keywords: 'faq booking حجز أسئلة réservation' },
  { kind: 'page', title: { ar: 'تواصل معنا', en: 'Contact us', fr: 'Contact' }, hint: { ar: 'واتساب، هاتف، بريد', en: 'WhatsApp, phone, email', fr: 'WhatsApp, téléphone, e-mail' }, href: '/contact', keywords: 'contact whatsapp phone email تواصل هاتف' },
];

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [...pages];
  for (const d of destinations) {
    items.push({ kind: 'destination', title: d.name, hint: d.tagline, href: `/destinations/${d.slug}`, keywords: `${d.name.ar} ${d.name.en}` });
    for (const a of d.attractions) {
      items.push({
        kind: 'place',
        title: a.name,
        hint: { ar: `${a.region.ar} · ${d.name.ar}`, en: `${a.region.en} · ${d.name.en}`, fr: `${tr(a.region, 'fr')} · ${tr(d.name, 'fr')}` },
        href: `/destinations/${d.slug}#place-${a.id}`,
        keywords: `${a.name.ar} ${a.name.en} ${a.region.ar} ${a.region.en}`,
      });
    }
  }
  for (const p of publishedPackages()) {
    items.push({
      kind: 'package',
      title: p.title,
      hint: { ar: `${p.code} · ${p.days} أيام`, en: `${p.code} · ${p.days} days`, fr: `${p.code} · ${p.days} jours` },
      href: `/packages/${p.slug}`,
      keywords: `${p.code} ${p.route.map((r) => `${r.city.ar} ${r.city.en}`).join(' ')}`,
    });
  }
  for (const g of guides) items.push({ kind: 'guide', title: g.title, hint: g.excerpt, href: `/guides/${g.slug}`, keywords: '' });
  return items;
}

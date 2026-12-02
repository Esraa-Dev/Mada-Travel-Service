import { destinations } from '@/lib/content/destinations';
import { art, photoById } from '@/lib/content/media';
import type { DestinationSlug, Language } from '@/lib/content/types';
import { tr, type Locale } from '@/lib/i18n';
import type { BuilderCity } from './types';


const CITIES: { id: string; destination: DestinationSlug; name: Language; photo?: string; places: string[] }[] = [
  { id: 'kuala-lumpur', destination: 'malaysia', name: { ar: 'كوالالمبور', en: 'Kuala Lumpur', fr: 'Kuala Lumpur' }, photo: 'my-kl-skyline', places: ['petronas', 'kl-tower', 'aquaria', 'bird-park', 'batu', 'genting', 'putrajaya'] },
  { id: 'selangor', destination: 'malaysia', name: { ar: 'سيلانجور', en: 'Selangor', fr: 'Selangor' }, photo: 'my-petronas', places: ['sunway', 'icity', 'batu'] },
  { id: 'genting', destination: 'malaysia', name: { ar: 'مرتفعات جنتنج', en: 'Genting Highlands', fr: 'Genting Highlands' }, photo: 'my-cameron', places: ['genting'] },
  { id: 'langkawi', destination: 'malaysia', name: { ar: 'لنكاوي', en: 'Langkawi', fr: 'Langkawi' }, photo: 'my-langkawi', places: ['langkawi-cable', 'kilim', 'eagle-square'] },
  { id: 'penang', destination: 'malaysia', name: { ar: 'بينانج', en: 'Penang', fr: 'Penang' }, photo: 'my-penang', places: ['penang-hill', 'george-town'] },
  { id: 'cameron', destination: 'malaysia', name: { ar: 'كاميرون هايلاند', en: 'Cameron Highlands', fr: 'Cameron Highlands' }, photo: 'my-cameron', places: ['cameron-tea'] },
  { id: 'phuket', destination: 'thailand', name: { ar: 'بوكيت', en: 'Phuket', fr: 'Phuket' }, photo: 'th-beach', places: ['phuket-old-town', 'big-buddha', 'elephant', 'sirinat', 'phi-phi', 'james-bond'] },
  { id: 'bangkok', destination: 'thailand', name: { ar: 'بانكوك', en: 'Bangkok', fr: 'Bangkok' }, photo: 'th-bangkok', places: ['grand-palace', 'wat-arun', 'siam'] },
  { id: 'ubud', destination: 'bali', name: { ar: 'أوبود', en: 'Ubud', fr: 'Ubud' }, photo: 'bali-terraces', places: ['tegallalang', 'monkey-forest', 'batur'] },
  { id: 'uluwatu', destination: 'bali', name: { ar: 'أولواتو', en: 'Uluwatu', fr: 'Uluwatu' }, photo: 'bali-fields', places: ['uluwatu', 'tanah-lot'] },
  { id: 'seminyak', destination: 'bali', name: { ar: 'سيمينياك وكوتا', en: 'Seminyak & Kuta', fr: 'Seminyak et Kuta' }, photo: 'bali-fields', places: ['tanah-lot'] },
  { id: 'nusa-dua', destination: 'bali', name: { ar: 'نوسا دوا', en: 'Nusa Dua', fr: 'Nusa Dua' }, photo: 'bali-fields', places: ['nusa-penida'] },
  { id: 'jakarta', destination: 'indonesia', name: { ar: 'جاكرتا', en: 'Jakarta', fr: 'Jakarta' }, places: ['istiqlal', 'monas'] },
  { id: 'puncak', destination: 'indonesia', name: { ar: 'بونشاك', en: 'Puncak', fr: 'Puncak' }, places: ['puncak'] },
  { id: 'bandung', destination: 'indonesia', name: { ar: 'باندونج', en: 'Bandung', fr: 'Bandung' }, places: ['tangkuban'] },
  { id: 'yogyakarta', destination: 'indonesia', name: { ar: 'يوجياكارتا', en: 'Yogyakarta', fr: 'Yogyakarta' }, photo: 'id-prambanan', places: ['borobudur'] },
  { id: 'lombok', destination: 'indonesia', name: { ar: 'لومبوك', en: 'Lombok', fr: 'Lombok' }, places: ['gili'] },
  { id: 'hanoi', destination: 'vietnam', name: { ar: 'هانوي وها لونج', en: 'Hanoi & Ha Long', fr: 'Hanoï et Ha Long' }, photo: 'vn-halong', places: ['hanoi-old', 'halong', 'sapa'] },
  { id: 'da-nang', destination: 'vietnam', name: { ar: 'دا نانج وهوي آن', en: 'Da Nang & Hoi An', fr: 'Da Nang et Hoi An' }, photo: 'vn-lagoon', places: ['hoi-an', 'golden-bridge'] },
  { id: 'ho-chi-minh', destination: 'vietnam', name: { ar: 'مدينة هو تشي منه', en: 'Ho Chi Minh City', fr: 'Hô Chi Minh-Ville' }, places: [] },
  { id: 'phu-quoc', destination: 'vietnam', name: { ar: 'فو كوك', en: 'Phu Quoc', fr: 'Phu Quoc' }, places: ['phu-quoc'] },
  { id: 'singapore', destination: 'singapore', name: { ar: 'سنغافورة', en: 'Singapore', fr: 'Singapour' }, photo: 'sg-marina', places: ['gardens-bay', 'marina', 'uss', 'mandai', 'sultan-mosque'] },
];

export function builderCatalog(locale: Locale): BuilderCity[] {
  const dests = destinations;
  return CITIES.map((c) => {
    const d = dests.find((x) => x.slug === c.destination)!;
    const photo = photoById(c.photo ?? art.destination[c.destination].hero);
    return {
      id: c.id,
      destination: c.destination,
      destinationName: tr(d.name, locale),
      name: tr(c.name, locale),
      photo: photo ? { src: photo.src, alt: tr(photo.alt, locale) } : null,
      places: c.places
        .map((id) => d.attractions.find((a) => a.id === id))
        .filter((a): a is NonNullable<typeof a> => !!a)
        .map((a) => ({ id: a.id, name: tr(a.name, locale) })),
    };
  });
}

/** Maps package route city names (English) to builder city ids, to start a program from a package. */
export const CITY_BY_ENGLISH_NAME: Record<string, string> = Object.fromEntries(CITIES.map((c) => [c.name.en as string, c.id]));

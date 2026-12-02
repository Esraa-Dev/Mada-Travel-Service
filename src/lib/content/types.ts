import { Locale } from "../i18n";

export type Language = Record<Locale, string>;

export type DestinationSlug = 'malaysia' | 'thailand' | 'bali' | 'indonesia' | 'vietnam' | 'singapore';

export type TripStyle = 'honeymoon' | 'family' | 'private-pool' | 'multi-city' | 'nature' | 'city' | 'islands' | 'theme-parks';

export type AttractionKind = 'city' | 'nature' | 'island' | 'culture' | 'family' | 'adventure';

export interface Attraction {
  id: string;
  name: Language;
  region: Language;
  kind: AttractionKind;
  summary: Language;
}

export interface Destination {
  slug: DestinationSlug;
  priority: number;
  name: Language;
  tagline: Language;
  operation: 'direct' | 'partner';
  coords: { lat: number; lng: number };
  timeZone: string;
  overview: Language;
  regions: { name: Language; note: Language }[];
  attractions: Attraction[];
  activities: Language[];
  tripStyles: TripStyle[];
  practical: {
    capital: Language;
    currency: Language;
    languages: Language;
    timeZoneLabel: Language;
    emergency: Language;
    plugs: Language;
    climate: Language;
    gettingAround: Language;
    halalFood: Language;
  };
  madaServices: Language[];
}

export interface ItineraryDay {
  day: number;
  title: Language;
  body: Language;
  kind?: 'arrival' | 'tour' | 'free' | 'transfer' | 'departure' | 'pending';
  optional?: Language;
}

export interface AccommodationLine {
  city: Language;
  nights: number;
  category: Language;
  room: Language;
  meals: Language;
}

export interface PackagePrice {
  amount: number | null;
  currency: 'MYR';
  basis: Language;
  verified: boolean;
}

export interface ContentFlag {
  field: string;
  note: string;
}

export interface TravelPackage {
  slug: string;
  code: string;
  status: 'published' | 'draft';
  destination: DestinationSlug;
  title: Language;
  summary: Language;
  days: number;
  nights: number;
  travellers: number | null;
  styles: TripStyle[];
  route: { city: Language; nights: number }[];
  highlights: Language[];
  itinerary: ItineraryDay[];
  accommodation: AccommodationLine[];
  transport: Language[];
  includes: Language[];
  excludes: Language[];
  notes: Language[];
  price: PackagePrice;
  source: string;
  flags: ContentFlag[];
}

export interface Offer {
  id: string;
  status: 'published' | 'draft';
  title: Language;
  occasion: Language;
  body: Language;
  validFrom: string | null;
  validTo: string | null;
  packageSlugs: string[];
}

export interface Guide {
  slug: string;
  destination: DestinationSlug | null;
  title: Language;
  excerpt: Language;
  readingMinutes: number;
  sections: { heading: Language; body: Language }[];
  updated: string;
}

export interface Testimonial {
  id: string;
  status: 'published' | 'draft';
  name: string;
  country: Language;
  quote: Language;
  consentReference: string;
}

export interface PricingInboxItem {
  id: string;
  amount: number;
  currency: 'MYR';
  travellers: number;
  description: string;
  status: 'unassigned' | 'assigned';
  assignedTo: string | null;
  source: string;
}
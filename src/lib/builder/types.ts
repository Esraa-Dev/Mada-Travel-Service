import type { DestinationSlug } from '@/lib/content/types';
import type { Locale } from '@/lib/i18n';

/**
 * Trip Builder ("Your proposed program"), modelled on the client's reference document: a visitor picks the
 * services they need (full package, hotels, transport, tours), their cities and nights in order, hotel
 * preferences and tours. The site then lays out the program like the document: details, hotels, every
 * transfer and flight, and a day-by-day plan. MADA prices it on WhatsApp.
 */
export type ServiceKey = 'package' | 'hotel' | 'transport' | 'tour';
export type LegMode = 'car' | 'flight' | 'suggest';
export type RoomType = 'standard' | 'deluxe' | 'suite' | 'family' | 'villa' | 'apartment';
export type HotelCategory = 'any' | '3' | '4' | '5';
export type VehicleChoice = 'auto' | 'vip';
export type TripType = '' | 'honeymoon' | 'family' | 'friends' | 'group' | 'business';

export interface BuilderPlace {
  id: string;
  name: string;
}

/** A city a visitor can stay in, prepared on the server in the visitor's language. */
export interface BuilderCity {
  id: string;
  destination: DestinationSlug;
  destinationName: string;
  name: string;
  photo: { src: string; alt: string } | null;
  places: BuilderPlace[];
}

export interface StayInput {
  /** Stable key for React lists. */
  key: string;
  city: string;
  nights: number;
  /** How the visitor reaches this city from the previous one (ignored for the first stay). */
  mode: LegMode;
  rooms: number;
  room: RoomType;
  category: HotelCategory;
  breakfast: boolean;
  /** One entry per tour day; each lists the places to visit that day. */
  tours: string[][];
}

export interface ProgramInput {
  v: 1;
  ref: string;
  services: ServiceKey[];
  tripType: TripType;
  arrival: string; // YYYY-MM-DD
  adults: number;
  children: number;
  vehicle: VehicleChoice;
  stays: StayInput[];
  name: string;
  nationality: string;
  phone: string;
  email: string;
  notes: string;
  /** Package the visitor started from, if any (code, for the team). */
  basedOn: string;
}

export type ProgramLocale = Locale;

import type { LegMode, ProgramInput, ServiceKey, StayInput } from './types';

/**
 * Pure program logic shared by the builder and the online view: dates, transfers, the day-by-day plan and
 * the shareable link. No business rule is invented here: transfer types follow the reference document
 * (airport pickup by private car, hotel-to-airport, flight, pickup at the next airport) and MADA's own
 * programs; anything not known is left for the team to confirm ("suggest").
 */

/** Legs MADA's own programs already use (package documents). Other legs default to "let MADA suggest". */
const KNOWN_LEGS: Record<string, LegMode> = {
  'kuala-lumpur>langkawi': 'flight',
  'langkawi>kuala-lumpur': 'flight',
  'langkawi>penang': 'flight',
  'penang>cameron': 'car',
  'cameron>selangor': 'car',
  'kuala-lumpur>genting': 'car',
  'genting>kuala-lumpur': 'car',
  'kuala-lumpur>selangor': 'car',
  'selangor>kuala-lumpur': 'car',
  'phuket>bangkok': 'flight',
};
export const defaultLeg = (from: string, to: string): LegMode => KNOWN_LEGS[`${from}>${to}`] ?? 'suggest';

/** Vehicle class from the group size (confirmed capacities: 7 / 10 / 14 / 44). */
export type VehicleClass = 'regular' | 'vip' | 'van' | 'bus' | 'multiple';
export function vehicleFor(travellers: number, vip: boolean): VehicleClass {
  if (vip && travellers <= 10) return 'vip';
  if (travellers <= 7) return 'regular';
  if (travellers <= 14) return 'van';
  if (travellers <= 44) return 'bus';
  return 'multiple';
}

export const has = (p: Pick<ProgramInput, 'services'>, s: Exclude<ServiceKey, 'package'>) => p.services.includes('package') || p.services.includes(s);

/* ── Dates ─────────────────────────────────────────────────────────────── */
const DAY = 86_400_000;
const parse = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, (m || 1) - 1, d || 1);
};
export const addDays = (iso: string, n: number) => new Date(parse(iso) + n * DAY).toISOString().slice(0, 10);
export const isDate = (iso: string) => /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(parse(iso));
export const totalNights = (stays: StayInput[]) => stays.reduce((s, x) => s + Math.max(0, x.nights), 0);

/** Check-in / check-out date of every stay. */
export function stayDates(p: ProgramInput) {
  let cursor = p.arrival;
  return p.stays.map((s) => {
    const from = cursor;
    const to = addDays(cursor, s.nights);
    cursor = to;
    return { from, to };
  });
}

/** The most tour days a stay can hold: the full days between arrival and departure. */
export const maxTourDays = (nights: number) => Math.max(0, nights - 1);

/* ── Schedule ──────────────────────────────────────────────────────────── */
export type ItemKind = 'pickup' | 'dropoff' | 'flight' | 'drive' | 'transfer' | 'tour' | 'free';
export interface ScheduleItem {
  date: string;
  kind: ItemKind;
  /** City ids involved (from/to or the city of a tour). */
  from?: string;
  to?: string;
  city?: string;
  places?: string[];
}

/**
 * Builds the dated plan, in the same order as the reference document: arrival pickup, then for each move
 * between cities the drop at the airport, the flight and the pickup (or a road transfer), tours on the full
 * days in each city, free days for the rest, and the drop at the airport on the last day.
 */
export function buildSchedule(p: ProgramInput): ScheduleItem[] {
  if (!isDate(p.arrival) || !p.stays.length) return [];
  const transport = has(p, 'transport');
  const tours = has(p, 'tour');
  const dates = stayDates(p);
  const out: ScheduleItem[] = [];

  p.stays.forEach((s, i) => {
    const { from, to } = dates[i];
    if (i === 0) {
      if (transport) out.push({ date: from, kind: 'pickup', to: s.city });
    } else if (transport) {
      const prev = p.stays[i - 1].city;
      if (s.mode === 'flight') {
        out.push({ date: from, kind: 'dropoff', from: prev });
        out.push({ date: from, kind: 'flight', from: prev, to: s.city });
        out.push({ date: from, kind: 'pickup', to: s.city });
      } else if (s.mode === 'car') {
        out.push({ date: from, kind: 'drive', from: prev, to: s.city });
      } else {
        out.push({ date: from, kind: 'transfer', from: prev, to: s.city });
      }
    }
    // Full days in this city: tours first, the rest are free days.
    const fullDays = maxTourDays(s.nights);
    const tourDays = tours ? s.tours.slice(0, fullDays) : [];
    for (let d = 1; d <= fullDays; d++) {
      const date = addDays(from, d);
      const tour = tourDays[d - 1];
      out.push(tour ? { date, kind: 'tour', city: s.city, places: tour } : { date, kind: 'free', city: s.city });
    }
    if (i === p.stays.length - 1 && transport) out.push({ date: to, kind: 'dropoff', from: s.city });
  });
  return out;
}

/** Every transfer/flight in order, for the "Tours and transportation" strip. */
export const transportItems = (schedule: ScheduleItem[]) => schedule.filter((x) => x.kind !== 'tour' && x.kind !== 'free');

/* ── Reference and sharing ─────────────────────────────────────────────── */
export function newRef(): string {
  const n = Date.now().toString(36).slice(-5).toUpperCase();
  const r = Math.floor(Math.random() * 36 ** 2).toString(36).padStart(2, '0').toUpperCase();
  return `MD-${n}${r}`;
}

/**
 * Shareable link payload. Phone and email are deliberately left out: the link travels in chat messages,
 * and WhatsApp already gives MADA the visitor's number.
 */
export function encodeProgram(p: ProgramInput): string {
  const shared = { ...p, phone: '', email: '' };
  const json = JSON.stringify(shared);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeProgram(code: string): ProgramInput | null {
  try {
    const b64 = code.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const p = JSON.parse(new TextDecoder().decode(bytes)) as ProgramInput;
    if (p?.v !== 1 || !Array.isArray(p.stays) || !Array.isArray(p.services)) return null;
    return sanitize(p);
  } catch {
    return null;
  }
}

const clampInt = (n: unknown, min: number, max: number, fallback: number) => {
  const v = Math.round(Number(n));
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
};
const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.slice(0, max) : '');
const oneOf = <T extends string>(v: unknown, list: readonly T[], fallback: T): T => (list.includes(v as T) ? (v as T) : fallback);

/** Defensive normalisation of a program read from a link or storage. */
export function sanitize(p: ProgramInput): ProgramInput {
  return {
    v: 1,
    ref: /^MD-[A-Z0-9]{4,10}$/.test(p.ref) ? p.ref : newRef(),
    services: p.services.filter((s): s is ServiceKey => ['package', 'hotel', 'transport', 'tour'].includes(s)),
    tripType: oneOf(p.tripType, ['', 'honeymoon', 'family', 'friends', 'group', 'business'] as const, ''),
    arrival: isDate(p.arrival) ? p.arrival : '',
    adults: clampInt(p.adults, 1, 99, 2),
    children: clampInt(p.children, 0, 50, 0),
    vehicle: oneOf(p.vehicle, ['auto', 'vip'] as const, 'auto'),
    stays: p.stays.slice(0, 12).map((s, i) => ({
      key: str(s.key, 20) || `s${i}`,
      city: str(s.city, 40),
      nights: clampInt(s.nights, 1, 30, 2),
      mode: oneOf(s.mode, ['car', 'flight', 'suggest'] as const, 'suggest'),
      rooms: clampInt(s.rooms, 1, 50, 1),
      room: oneOf(s.room, ['standard', 'deluxe', 'suite', 'family', 'villa', 'apartment'] as const, 'deluxe'),
      category: oneOf(s.category, ['any', '3', '4', '5'] as const, 'any'),
      breakfast: s.breakfast !== false,
      tours: Array.isArray(s.tours) ? s.tours.slice(0, 30).map((t) => (Array.isArray(t) ? t.map((x) => str(x, 40)).slice(0, 12) : [])) : [],
    })),
    name: str(p.name, 80),
    nationality: str(p.nationality, 60),
    phone: str(p.phone, 30),
    email: str(p.email, 120),
    notes: str(p.notes, 600),
    basedOn: str(p.basedOn, 20),
  };
}

import Image from 'next/image';
import { BedDouble, CalendarDays, Car, Check, Compass, Info, Minus, Plane, Route, Sun } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { Locale } from '@/lib/i18n';
import { buildSchedule, has, stayDates, totalNights, transportItems, vehicleFor, type ScheduleItem } from '@/lib/builder/program';
import type { BuilderCity, ProgramInput, ServiceKey } from '@/lib/builder/types';
import { B } from './copy';

const VEHICLE_PHOTO: Record<string, string> = {
  regular: '/fleets/family-car-7-1.webp',
  vip: '/fleets/vip-car-2.webp',
  van: '/fleets/family-van-14.webp',
  bus: '/fleets/group-bus.webp',
  multiple: '/fleets/group-bus.webp',
};

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

export function formatDate(iso: string, locale: Locale, withWeekday = false) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    weekday: withWeekday ? 'short' : undefined,
    timeZone: 'UTC',
  }).format(d);
}

/** Human-readable line for one schedule item, used in the sheet and in the WhatsApp message. */
export function describeItem(item: ScheduleItem, cityName: (id?: string) => string, placeName: (id: string) => string, locale: Locale) {
  const v = { from: cityName(item.from), to: cityName(item.to), city: cityName(item.city) };
  switch (item.kind) {
    case 'pickup':
      return fill(B.pickup[locale], v);
    case 'dropoff':
      return fill(B.dropoff[locale], v);
    case 'flight':
      return fill(B.flight[locale], v);
    case 'drive':
      return fill(B.drive[locale], v);
    case 'transfer':
      return fill(B.transfer[locale], v);
    case 'tour':
      return item.places?.length
        ? fill(B.tourWith[locale], { ...v, places: item.places.map(placeName).join(locale === 'ar' ? '، ' : ', ') })
        : fill(B.tourSuggested[locale], v);
    case 'free':
      return fill(B.freeDay[locale], v);
  }
}

export function programTitle(p: ProgramInput, locale: Locale) {
  const nights = totalNights(p.stays);
  const days = nights + 1;
  const type = p.tripType ? B.tripTypes[p.tripType][locale] : B.program[locale];
  return `${type} · ${days} ${B.days[locale]}`;
}

/**
 * The proposed program, laid out like the client's reference document: services header, details, hotels,
 * tours and transportation, the day-by-day plan, then price and notes. Hotel names are never shown.
 */
export function ProgramSheet({ program: p, cities, locale }: { program: ProgramInput; cities: BuilderCity[]; locale: Locale }) {
  const city = (id?: string) => cities.find((c) => c.id === id);
  const cityName = (id?: string) => city(id)?.name ?? '—';
  const placeName = (id: string) => cities.flatMap((c) => c.places).find((x) => x.id === id)?.name ?? id;
  const schedule = buildSchedule(p);
  const moves = transportItems(schedule);
  const dates = stayDates(p);
  const nights = totalNights(p.stays);
  const departure = dates.at(-1)?.to ?? '';
  const travellers = p.adults + p.children;
  const vehicle = vehicleFor(travellers, p.vehicle === 'vip');
  const services: ServiceKey[] = ['package', 'hotel', 'transport', 'tour'];
  const on = (s: ServiceKey) => (s === 'package' ? p.services.includes('package') : has(p, s));
  const typeLabel = (k: ScheduleItem['kind']) => (k === 'tour' ? B.kind.tour[locale] : k === 'free' ? B.kind.free[locale] : B.kind.transport[locale]);

  const details: [string, string][] = [
    [B.clientName[locale], p.name || '~'],
    [B.programNo[locale], p.ref],
    [B.program[locale], programTitle(p, locale)],
    [B.travellers[locale], `${p.adults} ${B.adultsN[locale]}${p.children ? ` · ${p.children} ${B.childrenN[locale]}` : ''}`],
    [B.arrival[locale], formatDate(p.arrival, locale, true)],
    [B.departure[locale], formatDate(departure, locale, true)],
    [B.nationality[locale], p.nationality || '~'],
    ...(p.basedOn ? ([[B.basedOn[locale], p.basedOn]] as [string, string][]) : []),
  ];

  return (
    <article className="program-sheet space-y-8 text-mada-navy" aria-label={B.sheetTitle[locale]}>
      {/* Header: title, number and the four service boxes */}
      <header className="overflow-hidden rounded-[2rem] border border-card-line bg-card text-mada-navy">
        <div className="flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
          <div>
            <p className="meta text-steel">{B.sheetTitle[locale]}</p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{programTitle(p, locale)}</h2>
            <p className="mt-1 text-sm text-slate">
              {p.stays.map((s) => cityName(s.city)).join(locale === 'ar' ? ' ← ' : ' → ')}
            </p>
          </div>
          <p className="rounded-full bg-white px-4 py-2 text-sm">
            {B.programNo[locale]}: <span className="num font-semibold" dir="ltr">{p.ref}</span>
          </p>
        </div>
        <ul className="grid grid-cols-2 border-t border-card-line sm:grid-cols-4">
          {services.map((s) => (
            <li key={s} className="flex items-center gap-3 border-card-line px-6 py-4 text-sm odd:border-e sm:border-e sm:last:border-e-0">
              <span className={cn('grid size-6 shrink-0 place-items-center rounded-md', on(s) ? 'bg-mada-cyan text-aqua-ink' : 'border border-card-line bg-white text-slate')}>
                {on(s) ? <Check size={15} strokeWidth={3} aria-hidden="true" /> : <Minus size={13} aria-hidden="true" />}
              </span>
              <span className={on(s) ? 'font-semibold' : 'text-slate'}>{B.service[s].title[locale]}</span>
              <span className="sr-only">{on(s) ? '✓' : '—'}</span>
            </li>
          ))}
        </ul>
      </header>

      {/* Details */}
      <section aria-labelledby="ps-details" className="rounded-[2rem] border border-line p-6 sm:p-8">
        <h3 id="ps-details" className="flex items-center gap-2 text-lg font-semibold">
          <CalendarDays size={18} className="text-cyan-deep" aria-hidden="true" /> {B.details[locale]}
        </h3>
        <dl className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {details.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <dt className="text-sm text-slate">{k}</dt>
              <dd className="text-end text-sm font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Hotels */}
      {has(p, 'hotel') && (
        <section aria-labelledby="ps-hotels" className="rounded-[2rem] border border-line p-6 sm:p-8">
          <h3 id="ps-hotels" className="flex items-center gap-2 text-lg font-semibold">
            <BedDouble size={18} className="text-cyan-deep" aria-hidden="true" /> {B.hotels[locale]}
          </h3>
          <ul className="mt-5 space-y-3">
            {p.stays.map((s, i) => {
              const c = city(s.city);
              return (
                <li key={s.key} className="grid overflow-hidden rounded-2xl bg-mist sm:grid-cols-[9rem_1fr]">
                  <div className="relative h-32 sm:h-auto">
                    {c?.photo && <Image src={c.photo.src} alt={c.photo.alt} fill sizes="9rem" className="object-cover" />}
                  </div>
                  <div className="grid gap-x-6 gap-y-2 p-5 text-sm sm:grid-cols-3">
                    <div className="sm:col-span-3 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-lg font-semibold">{cityName(s.city)}</p>
                      <p className="text-slate">
                        {formatDate(dates[i].from, locale)} – {formatDate(dates[i].to, locale)}
                      </p>
                    </div>
                    <Fact label={B.nights[locale]} value={String(s.nights)} />
                    <Fact label={B.rooms[locale]} value={String(s.rooms)} />
                    <Fact label={B.room[locale]} value={B.roomTypes[s.room][locale]} />
                    <Fact label={B.breakfast[locale]} value={s.breakfast ? B.breakfastYes[locale] : B.breakfastNo[locale]} />
                    <Fact label={B.rate[locale]} value={B.categories[s.category][locale]} />
                    <Fact label={B.hotel[locale]} value={B.hotelChosen[locale]} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Tours and transportation */}
      {(moves.length > 0 || schedule.some((x) => x.kind === 'tour')) && (
        <section aria-labelledby="ps-moves" className="rounded-[2rem] border border-line p-6 sm:p-8">
          <h3 id="ps-moves" className="flex items-center gap-2 text-lg font-semibold">
            <Route size={18} className="text-cyan-deep" aria-hidden="true" /> {B.toursTransport[locale]}
          </h3>
          {has(p, 'transport') && (
            <p className="mt-2 text-sm text-slate">
              {B.vehicle[locale]}: <span className="font-semibold text-mada-navy">{B.vehicles[vehicle][locale]}</span>
            </p>
          )}
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {schedule
              .filter((x) => x.kind !== 'free')
              .map((x, i) => {
                const isFlight = x.kind === 'flight';
                const isTour = x.kind === 'tour';
                return (
                  <li key={i} className="overflow-hidden rounded-2xl border border-line bg-white">
                    <div className={cn('relative h-24', isFlight ? 'bg-steel' : isTour ? 'bg-mist' : 'bg-mist')}>
                      {isFlight ? (
                        <span className="absolute inset-0 grid place-items-center text-mada-cyan">
                          <Plane size={34} aria-hidden="true" className="rtl:-scale-x-100" />
                        </span>
                      ) : isTour ? (
                        city(x.city)?.photo ? (
                          <Image src={city(x.city)!.photo!.src} alt="" fill sizes="20rem" className="object-cover" />
                        ) : (
                          <span className="absolute inset-0 grid place-items-center text-cyan-deep">
                            <Compass size={30} aria-hidden="true" />
                          </span>
                        )
                      ) : (
                        <Image src={VEHICLE_PHOTO[vehicle]} alt="" fill sizes="20rem" className="object-cover" />
                      )}
                      <span className="absolute start-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-mada-navy">
                        {formatDate(x.date, locale)}
                      </span>
                    </div>
                    <p className="flex gap-2 p-4 text-sm leading-6">
                      {isFlight ? <Plane size={16} className="mt-1 shrink-0 text-cyan-deep" aria-hidden="true" /> : isTour ? <Compass size={16} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" /> : <Car size={16} className="mt-1 shrink-0 text-cyan-deep" aria-hidden="true" />}
                      {describeItem(x, cityName, placeName, locale)}
                    </p>
                  </li>
                );
              })}
          </ol>
        </section>
      )}

      {/* Day by day */}
      {schedule.length > 0 && (
        <section aria-labelledby="ps-days" className="rounded-[2rem] border border-line p-6 sm:p-8">
          <h3 id="ps-days" className="flex items-center gap-2 text-lg font-semibold">
            <Sun size={18} className="text-cyan-deep" aria-hidden="true" /> {B.dayByDay[locale]}
          </h3>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-sm">
              <thead>
                <tr className="bg-mist text-slate">
                  <th scope="col" className="w-36 px-4 py-3 text-start font-semibold">{B.date[locale]}</th>
                  <th scope="col" className="w-28 px-4 py-3 text-start font-semibold">{B.type[locale]}</th>
                  <th scope="col" className="px-4 py-3 text-start font-semibold">{B.detail[locale]}</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((x, i) => (
                  <tr key={i} className="border-b border-line align-top">
                    <td className="whitespace-nowrap px-4 py-3 font-medium">{formatDate(x.date, locale, true)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          'inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                          x.kind === 'tour' ? 'bg-mada-gold/20 text-gold-deep' : x.kind === 'free' ? 'bg-mist text-slate' : 'bg-mada-cyan/15 text-cyan-deep',
                        )}
                      >
                        {typeLabel(x.kind)}
                      </span>
                    </td>
                    <td className="px-4 py-3 leading-6">{describeItem(x, cityName, placeName, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate">
            {nights} {B.nightsWord[locale]} · {nights + 1} {B.days[locale]}
          </p>
        </section>
      )}

      {/* Price and notes */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[2rem] border border-card-line bg-card p-6 sm:p-8">
          <h3 className="text-lg font-semibold">{B.priceTitle[locale]}</h3>
          <p className="mt-3 text-sm leading-7 text-slate">{B.priceBody[locale]}</p>
          <p className="mt-2 text-xs text-slate">{B.currency[locale]}</p>
        </div>
        <div className="rounded-[2rem] bg-mist p-6 sm:p-8">
          <h3 className="text-lg font-semibold">{B.goodToKnow[locale]}</h3>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            {B.notesList.map((n) => (
              <li key={n.en} className="flex gap-2">
                <Info size={15} className="mt-1 shrink-0 text-cyan-deep" aria-hidden="true" />
                {n[locale]}
              </li>
            ))}
          </ul>
          {p.notes && <p className="mt-4 rounded-xl bg-white p-3 text-sm">{B.notes[locale]}: {p.notes}</p>}
        </div>
      </section>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <span className="block text-xs text-slate">{label}</span>
      <span className="font-semibold">{value}</span>
    </p>
  );
}
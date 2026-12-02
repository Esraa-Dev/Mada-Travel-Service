'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, BedDouble, CalendarDays, Car, Check, Compass, Copy, Minus, Pencil, Plane, Plus, Printer, RotateCcw, Trash2, UsersRound } from 'lucide-react';
import { WaIcon } from '@/components/layout/WhatsAppDock';
import { cn } from '@/lib/cn';
import type { Locale } from '@/lib/i18n';
import { addDays, buildSchedule, decodeProgram, defaultLeg, encodeProgram, has, isDate, maxTourDays, newRef, sanitize, stayDates, totalNights, vehicleFor } from '@/lib/builder/program';
import type { BuilderCity, HotelCategory, LegMode, ProgramInput, RoomType, ServiceKey, StayInput, TripType } from '@/lib/builder/types';
import { waLink } from '@/lib/whatsapp';
import { B } from './copy';
import { ProgramSheet, describeItem, formatDate, programTitle } from './ProgramSheet';

export interface BuilderPackage {
  slug: string;
  code: string;
  title: string;
  destination: string;
  stays: { city: string; nights: number }[];
}

const DRAFT_KEY = 'mada.builder.v1';
const STEP_IDS = ['services', 'cities', 'stay', 'tours', 'details', 'program'] as const;
type StepId = (typeof STEP_IDS)[number];

const today = () => new Date().toISOString().slice(0, 10);
let keySeq = 0;
const newKey = () => `s${Date.now().toString(36)}${(keySeq++).toString(36)}`;

function makeStay(city: string, prevCity: string | null, adults: number): StayInput {
  return {
    key: newKey(),
    city,
    nights: 2,
    mode: prevCity ? defaultLeg(prevCity, city) : 'suggest',
    rooms: Math.max(1, Math.ceil(adults / 2)),
    room: 'deluxe',
    category: 'any',
    breakfast: true,
    tours: [],
  };
}

function emptyProgram(ref = ''): ProgramInput {
  return {
    v: 1,
    // The reference is created in the browser (after mount) so server and client HTML match.
    ref,
    services: ['package'],
    tripType: '',
    arrival: '',
    adults: 2,
    children: 0,
    vehicle: 'auto',
    stays: [],
    name: '',
    nationality: '',
    phone: '',
    email: '',
    notes: '',
    basedOn: '',
  };
}

const field = 'field';
const label = 'mb-1 block text-sm font-medium text-mada-navy';

/**
 * Trip Builder: the client's "proposed program" concept as an interactive, step-by-step tool. It ends on the
 * program sheet, which the visitor can send on WhatsApp, share as a link, print or keep editing.
 */
export function TripBuilder({ locale, cities, packages }: { locale: Locale; cities: BuilderCity[]; packages: BuilderPackage[] }) {
  const L = (v: Record<Locale, string>) => v[locale];
  const [p, setP] = useState<ProgramInput>(emptyProgram);
  const [step, setStep] = useState<StepId>('services');
  const [errors, setErrors] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [sentLink, setSentLink] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const cityById = (id?: string) => cities.find((c) => c.id === id);
  const firstCityOf = (dest?: string | null) => cities.find((c) => c.destination === dest)?.id ?? cities[0].id;

  // Start: shared link (#p=…) → package (?package=) → destination (?destination=) → saved draft → empty.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.slice(1));
    let next: ProgramInput | null = null;
    const shared = hash.get('p');
    if (shared) next = decodeProgram(shared);
    const pkg = packages.find((x) => x.slug === sp.get('package'));
    if (!next && pkg) {
      const base = emptyProgram();
      base.basedOn = pkg.code;
      base.stays = pkg.stays.map((s, i, all) => ({ ...makeStay(s.city, i ? all[i - 1].city : null, base.adults), nights: s.nights }));
      next = base;
    }
    const dest = sp.get('destination');
    if (!next && dest && cities.some((c) => c.destination === dest)) {
      const base = emptyProgram();
      base.stays = [makeStay(firstCityOf(dest), null, base.adults)];
      next = base;
    }
    if (!next) {
      try {
        const raw = localStorage.getItem(DRAFT_KEY);
        if (raw) next = sanitize(JSON.parse(raw));
      } catch {
        /* storage unavailable */
      }
    }
    const from = sp.get('from');
    if (next && from && !next.notes) next.notes = from;
    const program = next ?? emptyProgram();
    setP({ ...program, ref: program.ref || newRef() });
    setReady(true);
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep a local draft (this device only).
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(p));
    } catch {
      /* ignore */
    }
  }, [p, ready]);

  const steps = useMemo(() => STEP_IDS.filter((s) => (s === 'stay' ? has(p, 'hotel') : s === 'tours' ? has(p, 'tour') : true)), [p]);
  const index = steps.indexOf(step);
  const go = (s: StepId) => {
    setErrors([]);
    setStep(s);
    requestAnimationFrame(() => {
      top.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      heading.current?.focus({ preventScroll: true });
    });
  };

  const validate = (s: StepId): string[] => {
    const e: string[] = [];
    if (s === 'services' && !p.services.length) e.push(L(B.pickService));
    if (s === 'cities') {
      if (!isDate(p.arrival)) e.push(L(B.needDate));
      else if (p.arrival < today()) e.push(L(B.pastDate));
      if (!p.stays.length) e.push(L(B.needCity));
    }
    if (s === 'details' && !p.name.trim()) e.push(L(B.needName));
    return e;
  };
  const next = () => {
    const e = validate(step);
    if (e.length) return setErrors(e);
    go(steps[index + 1]);
  };

  /* ── Updaters ── */
  const set = <K extends keyof ProgramInput>(k: K, v: ProgramInput[K]) => setP((x) => ({ ...x, [k]: v }));
  const setStay = (i: number, patch: Partial<StayInput>) =>
    setP((x) => {
      const stays = x.stays.map((s, j) => (j === i ? { ...s, ...patch } : s));
      // A new city changes the default way to get there, and to the next city.
      if (patch.city) {
        if (i > 0) stays[i] = { ...stays[i], mode: defaultLeg(stays[i - 1].city, patch.city), tours: [] };
        else stays[i] = { ...stays[i], tours: [] };
        if (stays[i + 1]) stays[i + 1] = { ...stays[i + 1], mode: defaultLeg(patch.city, stays[i + 1].city) };
      }
      return { ...x, stays };
    });
  const addStay = () =>
    setP((x) => {
      const prev = x.stays.at(-1);
      const dest = prev ? cityById(prev.city)?.destination : null;
      const candidate = cities.find((c) => c.destination === dest && !x.stays.some((s) => s.city === c.id))?.id ?? firstCityOf(dest);
      return { ...x, stays: [...x.stays, makeStay(candidate, prev?.city ?? null, x.adults)] };
    });
  const removeStay = (i: number) => setP((x) => ({ ...x, stays: x.stays.filter((_, j) => j !== i) }));
  const moveStay = (i: number, d: -1 | 1) =>
    setP((x) => {
      const j = i + d;
      if (j < 0 || j >= x.stays.length) return x;
      const stays = [...x.stays];
      [stays[i], stays[j]] = [stays[j], stays[i]];
      return { ...x, stays: stays.map((s, k) => ({ ...s, mode: k ? defaultLeg(stays[k - 1].city, s.city) : s.mode })) };
    });
  const toggleService = (s: ServiceKey) =>
    setP((x) => {
      if (s === 'package') return { ...x, services: x.services.includes('package') ? [] : ['package'] };
      const list = x.services.filter((v) => v !== 'package');
      const nextList = list.includes(s) ? list.filter((v) => v !== s) : [...list, s];
      // All three parts = the complete program.
      return { ...x, services: (['hotel', 'transport', 'tour'] as const).every((k) => nextList.includes(k)) ? ['package'] : nextList };
    });
  const startFrom = (slug: string) => {
    const pkg = packages.find((x) => x.slug === slug);
    setP((x) => ({
      ...x,
      basedOn: pkg?.code ?? '',
      stays: pkg ? pkg.stays.map((s, i, all) => ({ ...makeStay(s.city, i ? all[i - 1].city : null, x.adults), nights: s.nights })) : x.stays,
    }));
  };
  const reset = () => {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
    setP(emptyProgram(newRef()));
    setSentLink(null);
    go('services');
  };

  /* ── Output ── */
  const shareUrl = () => `${window.location.origin}/${locale}/plan/view#p=${encodeProgram(p)}`;
  const waMessage = () => {
    const cityName = (id?: string) => cityById(id)?.name ?? '—';
    const placeName = (id: string) => cities.flatMap((c) => c.places).find((x) => x.id === id)?.name ?? id;
    const dates = stayDates(p);
    const lines = [
      L(B.waHeading),
      '',
      `• ${L(B.programNo)}: ${p.ref}`,
      `• ${L(B.clientName)}: ${p.name}`,
      `• ${L(B.program)}: ${programTitle(p, locale)}`,
      `• ${L(B.travellers)}: ${p.adults} ${L(B.adultsN)}${p.children ? ` + ${p.children} ${L(B.childrenN)}` : ''}`,
      `• ${L(B.arrival)}: ${formatDate(p.arrival, locale)} → ${formatDate(dates.at(-1)?.to ?? '', locale)}`,
      `• ${L(B.steps[0])}: ${(['hotel', 'transport', 'tour'] as const).filter((s) => has(p, s)).map((s) => L(B.service[s].title)).join(', ')}`,
      p.nationality && `• ${L(B.nationality)}: ${p.nationality}`,
      p.phone && `• ${L(B.phone)}: ${p.phone}`,
      p.email && `• ${L(B.email)}: ${p.email}`,
      p.basedOn && `• ${L(B.basedOn)}: ${p.basedOn}`,
      '',
      ...p.stays.map(
        (s, i) =>
          `${i + 1}. ${cityName(s.city)} — ${s.nights} ${L(B.nightsWord)} (${formatDate(dates[i].from, locale)} – ${formatDate(dates[i].to, locale)})` +
          (has(p, 'hotel') ? ` · ${L(B.categories[s.category])} · ${L(B.roomTypes[s.room])} ×${s.rooms} · ${L(B.breakfast)}: ${s.breakfast ? L(B.breakfastYes) : L(B.breakfastNo)}` : ''),
      ),
      '',
      ...buildSchedule(p)
        .filter((x) => x.kind !== 'free')
        .map((x) => `- ${formatDate(x.date, locale)}: ${describeItem(x, cityName, placeName, locale)}`),
      has(p, 'transport') ? `• ${L(B.vehicle)}: ${L(B.vehicles[vehicleFor(p.adults + p.children, p.vehicle === 'vip')])}` : '',
      p.notes && `• ${L(B.notes)}: ${p.notes}`,
      '',
      `${L(B.viewOnline)}: ${shareUrl()}`,
    ].filter((x): x is string => typeof x === 'string');
    return lines.join('\n').replace(/\n{3,}/g, '\n\n');
  };
  const send = () => {
    const link = waLink('custom', waMessage());
    setSentLink(link);
    window.open(link, '_blank', 'noopener,noreferrer');
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(L(B.copyLink), shareUrl());
    }
  };

  const nights = totalNights(p.stays);
  const departure = isDate(p.arrival) ? addDays(p.arrival, nights) : '';
  const vehicle = vehicleFor(p.adults + p.children, p.vehicle === 'vip');
  const grouped = useMemo(() => {
    const map = new Map<string, BuilderCity[]>();
    cities.forEach((c) => map.set(c.destinationName, [...(map.get(c.destinationName) ?? []), c]));
    return Array.from(map.entries());
  }, [cities]);

  return (
    <div ref={top} className="scroll-mt-28">
      {/* Stepper */}
      <ol className="no-print mb-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" aria-label={L(B.stepOf)}>
        {steps.map((s, i) => {
          const done = i < index;
          const current = s === step;
          return (
            <li key={s} className="shrink-0">
              <button
                type="button"
                disabled={i > index}
                onClick={() => go(s)}
                aria-current={current ? 'step' : undefined}
                className={cn(
                  'inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors',
                  current ? 'bg-steel text-white' : done ? 'bg-white text-mada-navy hover:bg-mada-cyan/15' : 'bg-white/60 text-slate',
                )}
              >
                <span className={cn('grid size-6 place-items-center rounded-full text-xs', current ? 'bg-mada-cyan text-aqua-ink' : done ? 'bg-mada-cyan/20 text-cyan-deep' : 'bg-mist')}>
                  {done ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : i + 1}
                </span>
                {L(B.steps[STEP_IDS.indexOf(s)])}
              </button>
            </li>
          );
        })}
      </ol>

      {step === 'program' ? (
        /* ── Final program ── */
        <div>
          <div className="no-print mb-6 flex flex-col gap-4 rounded-[2rem] bg-white p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 ref={heading} tabIndex={-1} className="text-2xl font-semibold outline-none">
                {L(B.steps[5])}
              </h2>
              <p className="mt-1 text-sm text-slate">{L(B.sendHint)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={send} className="inline-flex h-12 items-center gap-2 rounded-full bg-mada-cyan px-6 text-sm font-semibold text-aqua-ink hover:bg-cyan-bright">
                <WaIcon className="size-5" /> {L(B.send)}
              </button>
              <button type="button" onClick={copy} className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold hover:border-mada-cyan">
                <Copy size={16} aria-hidden="true" /> {copied ? L(B.copied) : L(B.copyLink)}
              </button>
              <button type="button" onClick={() => window.print()} className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold hover:border-mada-cyan">
                <Printer size={16} aria-hidden="true" /> {L(B.print)}
              </button>
              <button type="button" onClick={() => go('services')} className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-cyan-deep hover:underline">
                <Pencil size={15} aria-hidden="true" /> {L(B.edit)}
              </button>
            </div>
          </div>
          {sentLink && (
            <p role="status" className="no-print mb-6 rounded-2xl border-s-4 border-mada-gold bg-white p-4 text-sm">
              <strong className="font-semibold">{L(B.sentTitle)}</strong> {L(B.sentBody)}{' '}
              <a href={sentLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-cyan-deep underline">
                {L(B.openWa)}
              </a>
            </p>
          )}
          <ProgramSheet program={p} cities={cities} locale={locale} />
          <div className="no-print mt-8 flex justify-center">
            <button type="button" onClick={reset} className="inline-flex items-center gap-2 text-sm font-semibold text-slate hover:text-mada-navy">
              <RotateCcw size={15} aria-hidden="true" /> {L(B.startOver)}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* ── Step panel ── */}
          <div className="rounded-[2rem] border border-line bg-white p-5 sm:p-8 lg:col-span-8">
            {step === 'services' && (
              <div>
                <StepHeading refEl={heading} title={L(B.servicesTitle)} lede={L(B.servicesLede)} />
                <div className="mt-6 grid gap-3 sm:grid-cols-2" role="group" aria-label={L(B.servicesTitle)}>
                  {(['package', 'hotel', 'transport', 'tour'] as const).map((s) => {
                    const checked = s === 'package' ? p.services.includes('package') : has(p, s);
                    const Icon = { package: Compass, hotel: BedDouble, transport: Car, tour: CalendarDays }[s];
                    return (
                      <button
                        key={s}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleService(s)}
                        className={cn(
                          'flex items-start gap-4 rounded-2xl border p-5 text-start transition-colors',
                          checked ? 'border-mada-cyan' : 'border-line hover:border-mada-cyan',
                          s === 'package' && 'sm:col-span-2',
                        )}
                      >
                        <span className={cn('grid size-11 shrink-0 place-items-center rounded-xl', checked ? 'bg-mada-cyan text-aqua-ink' : 'bg-mist text-cyan-deep')}>
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold">{L(B.service[s].title)}</span>
                          <span className={cn('mt-1 block text-sm leading-6 text-slate')}>{L(B.service[s].body)}</span>
                        </span>
                        <span className={cn('grid size-6 shrink-0 place-items-center rounded-md border', checked ? 'border-mada-cyan bg-mada-cyan text-aqua-ink' : 'border-line')}>
                          {checked && <Check size={15} strokeWidth={3} aria-hidden="true" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <fieldset className="mt-8">
                  <legend className={label}>{L(B.tripType)}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(['honeymoon', 'family', 'friends', 'group', 'business'] as const).map((tt) => (
                      <button
                        key={tt}
                        type="button"
                        aria-pressed={p.tripType === tt}
                        onClick={() => set('tripType', (p.tripType === tt ? '' : tt) as TripType)}
                        className={cn('inline-flex min-h-10 items-center rounded-full px-4 text-sm', p.tripType === tt ? 'bg-steel text-white' : 'border border-line hover:border-mada-cyan')}
                      >
                        {L(B.tripTypes[tt])}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {packages.length > 0 && (
                  <label className="mt-8 block">
                    <span className={label}>{L(B.startFrom)}</span>
                    <select className={field} value={packages.find((x) => x.code === p.basedOn)?.slug ?? ''} onChange={(e) => startFrom(e.target.value)}>
                      <option value="">{L(B.startBlank)}</option>
                      {packages.map((x) => (
                        <option key={x.slug} value={x.slug}>
                          {x.code} · {x.title}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
            )}

            {step === 'cities' && (
              <div>
                <StepHeading refEl={heading} title={L(B.whereTitle)} lede={L(B.whereLede)} />
                <div className="mt-6 grid gap-5 sm:grid-cols-3">
                  <label className="block">
                    <span className={label}>{L(B.arrival)}</span>
                    <input type="date" className={field} min={today()} value={p.arrival} onChange={(e) => set('arrival', e.target.value)} required />
                  </label>
                  <Stepper label={L(B.adults)} value={p.adults} min={1} max={99} onChange={(n) => set('adults', n)} locale={locale} />
                  <Stepper label={L(B.children)} value={p.children} min={0} max={50} onChange={(n) => set('children', n)} locale={locale} />
                </div>

                <ol className="mt-8 space-y-4">
                  {p.stays.map((s, i) => (
                    <li key={s.key} className="rounded-2xl bg-mist p-4 sm:p-5">
                      {i > 0 && has(p, 'transport') && (
                        <fieldset className="mb-4 border-b border-line pb-4">
                          <legend className="mb-2 text-xs font-semibold text-slate">{L(B.getThere)}</legend>
                          <div className="flex flex-wrap gap-2">
                            {(['car', 'flight', 'suggest'] as LegMode[]).map((m) => (
                              <button
                                key={m}
                                type="button"
                                aria-pressed={s.mode === m}
                                onClick={() => setStay(i, { mode: m })}
                                className={cn('inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium', s.mode === m ? 'bg-steel text-white' : 'border border-line bg-white')}
                              >
                                {m === 'flight' ? <Plane size={13} aria-hidden="true" /> : m === 'car' ? <Car size={13} aria-hidden="true" /> : null}
                                {L(B.mode[m])}
                              </button>
                            ))}
                          </div>
                        </fieldset>
                      )}
                      <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto_auto]">
                        <label className="block">
                          <span className={label}>
                            <span className="num me-2 text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                            {L(B.city)}
                          </span>
                          <select className={field} value={s.city} onChange={(e) => setStay(i, { city: e.target.value })}>
                            {grouped.map(([dest, list]) => (
                              <optgroup key={dest} label={dest}>
                                {list.map((c) => (
                                  <option key={c.id} value={c.id}>
                                    {c.name}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        </label>
                        <Stepper label={L(B.nights)} value={s.nights} min={1} max={30} onChange={(n) => setStay(i, { nights: n })} locale={locale} />
                        <div className="flex gap-1">
                          <IconBtn label={L(B.moveUp)} disabled={i === 0} onClick={() => moveStay(i, -1)}>
                            <ArrowUp size={16} />
                          </IconBtn>
                          <IconBtn label={L(B.moveDown)} disabled={i === p.stays.length - 1} onClick={() => moveStay(i, 1)}>
                            <ArrowDown size={16} />
                          </IconBtn>
                          <IconBtn label={L(B.remove)} onClick={() => removeStay(i)}>
                            <Trash2 size={16} />
                          </IconBtn>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
                <button type="button" onClick={addStay} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-dashed border-mada-navy/40 px-5 text-sm font-semibold hover:border-mada-cyan hover:text-cyan-deep">
                  <Plus size={16} aria-hidden="true" /> {L(B.addCity)}
                </button>

                {has(p, 'transport') && (
                  <label className="mt-8 flex items-center gap-3 text-sm">
                    <input type="checkbox" className="size-5 accent-[var(--color-cyan-deep)]" checked={p.vehicle === 'vip'} onChange={(e) => set('vehicle', e.target.checked ? 'vip' : 'auto')} />
                    {L(B.vipWish)}
                  </label>
                )}
              </div>
            )}

            {step === 'stay' && (
              <div>
                <StepHeading refEl={heading} title={L(B.stayTitle)} lede={L(B.stayLede)} />
                <ol className="mt-6 space-y-4">
                  {p.stays.map((s, i) => (
                    <li key={s.key} className="rounded-2xl bg-mist p-4 sm:p-5">
                      <p className="mb-4 font-semibold">
                        <span className="num me-2 text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                        {cityById(s.city)?.name} · {s.nights} {s.nights === 1 ? L(B.night) : L(B.nightsWord)}
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className={label}>{L(B.category)}</span>
                          <select className={field} value={s.category} onChange={(e) => setStay(i, { category: e.target.value as HotelCategory })}>
                            {(['any', '3', '4', '5'] as const).map((c) => (
                              <option key={c} value={c}>
                                {L(B.categories[c])}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="block">
                          <span className={label}>{L(B.room)}</span>
                          <select className={field} value={s.room} onChange={(e) => setStay(i, { room: e.target.value as RoomType })}>
                            {(['standard', 'deluxe', 'suite', 'family', 'villa', 'apartment'] as const).map((r) => (
                              <option key={r} value={r}>
                                {L(B.roomTypes[r])}
                              </option>
                            ))}
                          </select>
                        </label>
                        <Stepper label={L(B.rooms)} value={s.rooms} min={1} max={50} onChange={(n) => setStay(i, { rooms: n })} locale={locale} />
                        <label className="flex items-center gap-3 self-end pb-3 text-sm">
                          <input type="checkbox" className="size-5 accent-[var(--color-cyan-deep)]" checked={s.breakfast} onChange={(e) => setStay(i, { breakfast: e.target.checked })} />
                          {L(B.breakfast)}
                        </label>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {step === 'tours' && (
              <div>
                <StepHeading refEl={heading} title={L(B.toursTitle)} lede={L(B.toursLede)} />
                <ol className="mt-6 space-y-4">
                  {p.stays.map((s, i) => {
                    const c = cityById(s.city);
                    const max = maxTourDays(s.nights);
                    const tours = s.tours.slice(0, max);
                    return (
                      <li key={s.key} className="rounded-2xl bg-mist p-4 sm:p-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold">
                            <span className="num me-2 text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                            {c?.name}
                          </p>
                          <p className="text-xs text-slate">
                            {L(B.maxTours)}: <span className="num">{max}</span>
                          </p>
                        </div>
                        {max === 0 ? (
                          <p className="mt-3 text-sm text-slate">{L(B.noFullDays)}</p>
                        ) : (
                          <>
                            <ul className="mt-4 space-y-3">
                              {tours.map((day, d) => (
                                <li key={d} className="rounded-xl bg-white p-4">
                                  <div className="flex items-center justify-between gap-3">
                                    <p className="text-sm font-semibold">
                                      {L(B.tourDay)} {d + 1}
                                      {isDate(p.arrival) && <span className="ms-2 font-normal text-slate">· {formatDate(addDays(stayDates(p)[i].from, d + 1), locale, true)}</span>}
                                    </p>
                                    <IconBtn label={L(B.remove)} onClick={() => setStay(i, { tours: tours.filter((_, k) => k !== d) })}>
                                      <Trash2 size={15} />
                                    </IconBtn>
                                  </div>
                                  {c && c.places.length > 0 ? (
                                    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={L(B.pickPlaces)}>
                                      {c.places.map((pl) => {
                                        const on = day.includes(pl.id);
                                        return (
                                          <button
                                            key={pl.id}
                                            type="button"
                                            aria-pressed={on}
                                            onClick={() => setStay(i, { tours: tours.map((t, k) => (k === d ? (on ? t.filter((x) => x !== pl.id) : [...t, pl.id]) : t)) })}
                                            className={cn('inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium', on ? 'bg-steel text-white' : 'border border-line')}
                                          >
                                            {on && <Check size={12} strokeWidth={3} aria-hidden="true" />}
                                            {pl.name}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  ) : null}
                                  {day.length === 0 && <p className="mt-2 text-xs text-slate">{c?.places.length ? L(B.letMadaPick) : L(B.noPlaces)}</p>}
                                </li>
                              ))}
                            </ul>
                            {tours.length < max && (
                              <button type="button" onClick={() => setStay(i, { tours: [...tours, []] })} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-dashed border-mada-navy/40 bg-white px-4 text-sm font-semibold hover:border-mada-cyan">
                                <Plus size={15} aria-hidden="true" /> {L(B.addTourDay)}
                              </button>
                            )}
                          </>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            )}

            {step === 'details' && (
              <div>
                <StepHeading refEl={heading} title={L(B.detailsTitle)} lede={L(B.detailsLede)} />
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className={label}>{L(B.name)}</span>
                    <input className={field} value={p.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" required />
                  </label>
                  <label className="block">
                    <span className={label}>
                      {L(B.phone)} <span className="text-xs font-normal opacity-80">({L(B.optional)})</span>
                    </span>
                    <input className={field} type="tel" dir="ltr" value={p.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />
                  </label>
                  <label className="block">
                    <span className={label}>
                      {L(B.email)} <span className="text-xs font-normal opacity-80">({L(B.optional)})</span>
                    </span>
                    <input className={field} type="email" dir="ltr" value={p.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
                  </label>
                  <label className="block">
                    <span className={label}>
                      {L(B.nationality)} <span className="text-xs font-normal opacity-80">({L(B.optional)})</span>
                    </span>
                    <input className={field} value={p.nationality} onChange={(e) => set('nationality', e.target.value)} autoComplete="country-name" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className={label}>
                      {L(B.notes)} <span className="text-xs font-normal opacity-80">({L(B.optional)})</span>
                    </span>
                    <textarea className={field} rows={3} value={p.notes} onChange={(e) => set('notes', e.target.value)} />
                  </label>
                </div>
                <p className="mt-6 rounded-xl bg-mist p-4 text-xs leading-6 text-slate">{L(B.privacy)}</p>
              </div>
            )}

            {errors.length > 0 && (
              <ul role="alert" className="mt-6 space-y-1 rounded-xl bg-gold-100 p-4 text-sm font-medium text-gold-800 ring-1 ring-gold-500/40">
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
              <button
                type="button"
                onClick={() => go(steps[index - 1])}
                disabled={index === 0}
                className="inline-flex min-h-12 items-center rounded-full px-5 text-sm font-semibold text-mada-navy disabled:invisible"
              >
                {L(B.back)}
              </button>
              <p className="text-xs text-slate">
                {L(B.stepOf)} <span className="num">{index + 1}</span> / <span className="num">{steps.length}</span>
              </p>
              <button type="button" onClick={next} className="inline-flex min-h-12 items-center rounded-full bg-steel px-7 text-sm font-semibold text-white hover:bg-steel-hover">
                {steps[index + 1] === 'program' ? L(B.seeProgram) : L(B.next)}
              </button>
            </div>
          </div>

          {/* ── Live summary ── */}
          <aside className="lg:col-span-4" aria-label={L(B.summary)}>
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[2rem] border border-card-line bg-card text-mada-navy">
                <div className="p-6">
                  <p className="meta text-steel">{L(B.summary)}</p>
                  <p className="num mt-2 text-xs text-slate" dir="ltr">
                    {p.ref}
                  </p>
                  {p.stays.length === 0 ? (
                    <p className="mt-4 text-sm text-slate">{L(B.summaryEmpty)}</p>
                  ) : (
                    <ol className="mt-4 space-y-3">
                      {p.stays.map((s, i) => {
                        const c = cityById(s.city);
                        return (
                          <li key={s.key} className="flex items-center gap-3">
                            <span className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-white">
                              {c?.photo && <Image src={c.photo.src} alt="" fill sizes="44px" className="object-cover" />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-semibold">{c?.name}</span>
                              <span className="block text-xs text-slate">
                                {s.nights} {s.nights === 1 ? L(B.night) : L(B.nightsWord)}
                                {i > 0 && has(p, 'transport') && ` · ${L(B.mode[s.mode])}`}
                              </span>
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </div>
                <dl className="grid grid-cols-2 gap-px bg-card-line text-sm">
                  <div className="bg-card p-4">
                    <dt className="text-xs text-slate">{L(B.tripLength)}</dt>
                    <dd className="mt-0.5 font-semibold">
                      {nights ? `${nights + 1} ${L(B.days)}` : '—'}
                    </dd>
                  </div>
                  <div className="bg-card p-4">
                    <dt className="flex items-center gap-1 text-xs text-slate">
                      <UsersRound size={12} aria-hidden="true" /> {L(B.travellers)}
                    </dt>
                    <dd className="mt-0.5 font-semibold">{p.adults + p.children}</dd>
                  </div>
                  <div className="bg-card p-4">
                    <dt className="text-xs text-slate">{L(B.arrival)}</dt>
                    <dd className="mt-0.5 font-semibold">{p.arrival ? formatDate(p.arrival, locale) : '—'}</dd>
                  </div>
                  <div className="bg-card p-4">
                    <dt className="text-xs text-slate">{L(B.departure)}</dt>
                    <dd className="mt-0.5 font-semibold">{departure && nights ? formatDate(departure, locale) : '—'}</dd>
                  </div>
                </dl>
                {has(p, 'transport') && (
                  <p className="flex items-center gap-2 border-t border-card-line p-4 text-xs text-slate">
                    <Car size={14} className="text-steel" aria-hidden="true" /> {L(B.vehicles[vehicle])}
                  </p>
                )}
              </div>
              <ul className="flex flex-wrap gap-2 text-xs">
                {(['hotel', 'transport', 'tour'] as const).map((s) => (
                  <li key={s} className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1.5', has(p, s) ? 'bg-mada-cyan/15 font-semibold text-cyan-deep' : 'bg-white text-slate line-through')}>
                    {has(p, s) ? <Check size={12} strokeWidth={3} aria-hidden="true" /> : <Minus size={12} aria-hidden="true" />}
                    {L(B.service[s].title)}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function StepHeading({ title, lede, refEl }: { title: string; lede: string; refEl: React.RefObject<HTMLHeadingElement | null> }) {
  return (
    <div>
      <h2 ref={refEl} tabIndex={-1} className="text-2xl font-semibold outline-none sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-7 text-slate">{lede}</p>
    </div>
  );
}

function IconBtn({ label: text, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={text} title={text} onClick={onClick} disabled={disabled} className="grid size-10 place-items-center rounded-full border border-line bg-white text-mada-navy hover:border-mada-cyan disabled:opacity-35">
      <span aria-hidden="true">{children}</span>
    </button>
  );
}

function Stepper({ label: text, value, min, max, onChange, locale }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void; locale: Locale }) {
  return (
    <div>
      <span className={label}>{text}</span>
      <div className="flex h-12 items-center gap-1 rounded-full border border-line bg-white p-1" role="group" aria-label={text}>
        <button type="button" aria-label={`${text}: ${B.less[locale]}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} className="grid size-10 place-items-center rounded-full hover:bg-mist disabled:opacity-35">
          <Minus size={15} aria-hidden="true" />
        </button>
        <output className="num w-8 text-center font-semibold" aria-live="polite">
          {value}
        </output>
        <button type="button" aria-label={`${text}: ${B.more[locale]}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} className="grid size-10 place-items-center rounded-full hover:bg-mist disabled:opacity-35">
          <Plus size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
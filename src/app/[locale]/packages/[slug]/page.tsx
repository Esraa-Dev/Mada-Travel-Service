import type { Metadata } from 'next';
import Link from 'next/link';
import { BuildTripLink } from '@/components/ui/BuildTripLink';
import { RouteProgress } from '@/components/motion/Parallax';
import { notFound } from 'next/navigation';
import {
  BedDouble,
  CalendarDays,
  Check,
  Info,
  MapPin,
  Plane,
  Route as RouteIcon,
  UsersRound,
  X,
} from 'lucide-react';
import { InternalHero } from '@/components/ui/InternalHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WaButton } from '@/components/ui/WaButton';
import { ShareButton } from '@/components/ui/ShareButton';
import { RouteLine } from '@/components/packages/RouteLine';
import { PriceTag } from '@/components/packages/PriceTag';
import { ShortlistButton } from '@/components/packages/ShortlistButton';
import { PackageCard } from '@/components/packages/PackageCard';
import { PackageInquiryForm } from '@/components/forms/PackageInquiryForm';
import { destinationBySlug } from '@/lib/content/destinations';
import { art, photoById } from '@/lib/content/media';
import { packageBySlug, publishedPackages, toPublic } from '@/lib/content/packages';
import type { ItineraryDay } from '@/lib/content/types';
import { tr, type Locale, LOCALES, localeHref } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { cn } from '@/lib/cn';
import { siteConfig } from '@/lib/content/site';
import { ui } from '@/lib/ui';

type Tri = { ar: string; en: string; fr: string };

const kindLabel: Record<NonNullable<ItineraryDay['kind']>, Tri> = {
  arrival: { ar: 'وصول', en: 'Arrival', fr: 'Arrivée' },
  tour: { ar: 'جولة', en: 'Tour', fr: 'Excursion' },
  free: { ar: 'يوم حر', en: 'Free day', fr: 'Journée libre' },
  transfer: { ar: 'انتقال', en: 'Transfer', fr: 'Transfert' },
  departure: { ar: 'مغادرة', en: 'Departure', fr: 'Départ' },
  pending: { ar: 'غير مذكور في البرنامج', en: 'Not in the program', fr: 'Non précisé' },
};

const kindTone: Record<NonNullable<ItineraryDay['kind']>, string> = {
  arrival: 'bg-mada-cyan/15 text-cyan-deep',
  tour: 'bg-mada-gold/20 text-gold-deep',
  free: 'bg-mist text-slate',
  transfer: 'bg-mada-navy/10 text-mada-navy',
  departure: 'bg-mada-cyan/15 text-cyan-deep',
  pending: 'border border-dashed border-slate/40 text-slate',
};

const T = {
  packages: { ar: 'البرامج', en: 'Packages', fr: 'Circuits' },
  overview: { ar: 'نظرة سريعة', en: 'At a glance', fr: 'En bref' },
  highlights: { ar: 'أبرز ما في الرحلة', en: 'Trip highlights', fr: 'Les temps forts' },
  route: { ar: 'مسار الرحلة', en: 'Your route', fr: 'Votre itinéraire' },
  duration: { ar: 'المدة', en: 'Duration', fr: 'Durée' },
  travellers: { ar: 'عدد المسافرين', en: 'Travellers', fr: 'Voyageurs' },
  travellersUnknown: { ar: 'حسب طلبك', en: 'On request', fr: 'Selon votre demande' },
  cities: { ar: 'المدن', en: 'Cities', fr: 'Villes' },
  flights: { ar: 'طيران داخلي', en: 'Domestic flights', fr: 'Vols intérieurs' },
  flightsYes: { ar: 'مشمول', en: 'Included', fr: 'Inclus' },
  itinerary: { ar: 'البرنامج يوماً بيوم', en: 'Day by day', fr: 'Jour après jour' },
  itineraryLede: { ar: 'هذا ما ينتظرك في كل يوم من أيام الرحلة.', en: 'Here is what each day of the trip looks like.', fr: 'Voici le déroulé de chaque journée.' },
  day: { ar: 'اليوم', en: 'Day', fr: 'Jour' },
  optional: { ar: 'اختياري', en: 'Optional', fr: 'En option' },
  stay: { ar: 'الإقامة', en: 'Accommodation', fr: 'Hébergement' },
  stayLede: { ar: 'نوع الإقامة والغرفة والوجبات في كل مدينة.', en: 'The type of stay, room and meals in each city.', fr: 'Le type d’hébergement, la chambre et les repas dans chaque ville.' },
  nights: { ar: 'ليالٍ', en: 'nights', fr: 'nuits' },
  night: { ar: 'ليلة', en: 'night', fr: 'nuit' },
  room: { ar: 'الغرفة', en: 'Room', fr: 'Chambre' },
  meals: { ar: 'الوجبات', en: 'Meals', fr: 'Repas' },
  transport: { ar: 'التنقلات والطيران', en: 'Transport & flights', fr: 'Transports et vols' },
  includes: { ar: 'يشمل البرنامج', en: 'What’s included', fr: 'Ce qui est inclus' },
  excludes: { ar: 'لا يشمل البرنامج', en: 'Not included', fr: 'Non inclus' },
  pendingIncl: { ar: 'تفاصيل المشتملات قيد التأكيد. اسألنا عبر واتساب.', en: 'Inclusions are being confirmed. Ask us on WhatsApp.', fr: 'Le contenu est en cours de confirmation. Demandez-nous sur WhatsApp.' },
  pendingExcl: { ar: 'قيد التأكيد مع فريق مدى.', en: 'Being confirmed with the MADA team.', fr: 'En cours de confirmation avec l’équipe MADA.' },
  notes: { ar: 'معلومات مهمة', en: 'Good to know', fr: 'Bon à savoir' },
  priceTitle: { ar: 'السعر', en: 'Price', fr: 'Prix' },
  priceNote: { ar: 'نرسل لك سعر اليوم فوراً عبر واتساب، حسب تواريخك وعدد المسافرين.', en: 'We send you today’s price right away on WhatsApp, based on your dates and group size.', fr: 'Nous vous envoyons le prix du jour tout de suite sur WhatsApp, selon vos dates et votre groupe.' },
  book: { ar: 'اطلب السعر والحجز', en: 'Ask for price & booking', fr: 'Demander le prix et réserver' },
  bookShort: { ar: 'اطلب السعر', en: 'Ask for price', fr: 'Demander le prix' },
  customise: { ar: 'تريد تعديل البرنامج؟', en: 'Want to change something?', fr: 'Envie d’un changement ?' },
  customiseBody: { ar: 'نعدّل المدة والمدن ومستوى الإقامة، ونرسل لك البرنامج المعدّل خلال 24 ساعة.', en: 'We can adjust the length, cities and accommodation level, and send the revised program within 24 hours.', fr: 'Nous pouvons ajuster la durée, les villes et le niveau d’hébergement, et vous envoyer le programme révisé sous 24 heures.' },
  customiseCta: { ar: 'اطلب تعديلاً عبر واتساب', en: 'Ask for changes on WhatsApp', fr: 'Demander une modification sur WhatsApp' },
  customiseBuilder: { ar: 'خصّص هذا البرنامج بنفسك', en: 'Customise this program', fr: 'Personnaliser ce circuit' },
  formTitle: { ar: 'اطلب السعر والتوفر', en: 'Request price & availability', fr: 'Demander le prix et les disponibilités' },
  formLede: { ar: 'أرسل تواريخك وعدد المسافرين، ونرد عليك عبر واتساب.', en: 'Send your dates and number of travellers, and we will reply on WhatsApp.', fr: 'Envoyez vos dates et le nombre de voyageurs : nous vous répondons sur WhatsApp.' },
  related: { ar: 'برامج أخرى قد تعجبك', en: 'You may also like', fr: 'Vous aimerez aussi' },
  partner: { ar: 'تُنفَّذ الخدمات الأرضية مع شركاء محليين موثوقين، ويتابعها فريق مدى معك.', en: 'Ground services are run with trusted local partners and followed by the MADA team.', fr: 'Les services sur place sont assurés avec des partenaires locaux de confiance, suivis par l’équipe MADA.' },
  waMessage: { ar: 'مرحباً مدى، أرغب بمعرفة سعر هذا البرنامج:', en: 'Hello MADA, I’d like the price of this program:', fr: 'Bonjour MADA, j’aimerais connaître le prix de ce circuit :' },
  waChange: { ar: 'مرحباً مدى، أرغب بتعديل هذا البرنامج:', en: 'Hello MADA, I’d like to adjust this program:', fr: 'Bonjour MADA, j’aimerais adapter ce circuit :' },
  codeLabel: { ar: 'رمز البرنامج', en: 'Program code', fr: 'Code du circuit' },
} satisfies Record<string, Tri>;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    publishedPackages().map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const raw = packageBySlug(slug);
  if (!raw || raw.status !== 'published') return {};
  const p = toPublic(raw);
  const og = art.packageCover[p.slug] ?? art.destination[p.destination]?.hero;
  return pageMeta(locale, `/packages/${slug}`, tr(p.title, locale), tr(p.summary, locale), og);
}

export default async function PackagePage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const raw = packageBySlug(slug);
  if (!raw || raw.status !== 'published') notFound();
  const p = toPublic(raw);
  const d = destinationBySlug(p.destination)!;
  const L = (v: Tri) => v[locale];
  const x = (v: { ar: string; en: string; fr: string }) => tr(v, locale);
  const isArabic = locale === 'ar';
  const nightsWord = (n: number) => (n === 1 ? L(T.night) : L(T.nights));
  const coverPhoto = photoById(art.packageCover[p.slug] ?? art.destination[p.destination].hero);
  const cities = Array.from(new Set(p.route.map((r) => x(r.city))));
  const hasDomesticFlight = p.itinerary.some((day) => /flight|Fly /i.test(day.title.en)) || p.transport.some((t) => /flight/i.test(t.en));
  const title = x(p.title);
  const waFields: [string, string][] = [
    [L(T.codeLabel), p.code],
    [tr(ui.wa.page, locale), title],
  ];

  const all = publishedPackages();
  const related = [...all.filter((r) => r.slug !== p.slug && r.destination === p.destination), ...all.filter((r) => r.destination !== p.destination)].slice(0, 3);
  const coverOf = (s: string, dest: string, fallbackTitle: string) => {
    const directCover = art.packageCover[s];
    if (directCover) {
      const photo = photoById(directCover);
      return {
        src: photo?.src ?? directCover,
        alt: photo ? x(photo.alt) : fallbackTitle,
      };
    }
    const ph = photoById(art.destination[dest as keyof typeof art.destination].hero);
    return ph ? { src: ph.src, alt: x(ph.alt) } : undefined;
  };

  const facts = [
    { icon: CalendarDays, label: L(T.duration), value: `${p.days} ${tr(ui.common.days, locale)} / ${p.nights} ${tr(ui.common.nights, locale)}` },
    { icon: UsersRound, label: L(T.travellers), value: p.travellers != null ? `${p.travellers} ${tr(ui.common.travellers, locale)}` : L(T.travellersUnknown) },
    { icon: MapPin, label: L(T.cities), value: cities.join(isArabic ? '، ' : ', ') },
    ...(hasDomesticFlight ? [{ icon: Plane, label: L(T.flights), value: L(T.flightsYes) }] : []),
  ];

  return (
    <div className="bg-white text-mada-navy">
      <InternalHero
        locale={locale}
        eyebrow={`${x(d.name)} · ${p.code}`}
        title={title}
        lede={x(p.summary)}
        image={coverPhoto?.src ?? '/hero/packages.webp'}
        imageAlt={coverPhoto ? x(coverPhoto.alt) : ''}
        objectPosition={coverPhoto?.focal ?? 'center'}
        size="md"
        sections={[
          { id: 'glance', label: L(T.overview) },
          { id: 'itinerary', label: L(T.itinerary) },
          { id: 'stay', label: L(T.stay) },
          { id: 'transport', label: L(T.transport) },
          { id: 'request', label: L(T.priceTitle) },
        ]}
        breadcrumb={
          <nav aria-label="breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={localeHref(locale, '/packages')} className="hover:text-mada-cyan">
                  {L(T.packages)}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={localeHref(locale, `/destinations/${d.slug}`)} className="hover:text-mada-cyan">
                  {x(d.name)}
                </Link>
              </li>
            </ol>
          </nav>
        }
      >
        <ul className="flex flex-wrap gap-2.5 text-sm">
          <li className="rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-sm">
            <span className="num">{p.days}</span> {tr(ui.common.days, locale)} · <span className="num">{p.nights}</span> {tr(ui.common.nights, locale)}
          </li>
          {p.travellers != null && (
            <li className="rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="num">{p.travellers}</span> {tr(ui.common.travellers, locale)}
            </li>
          )}
        </ul>
      </InternalHero>

      <div className="shell grid gap-12 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
        {/* Main column */}
        <div className="min-w-0 space-y-16 lg:col-span-8">
          {/* At a glance */}
          <section aria-labelledby="glance">
            <SectionHeading id="glance" eyebrow={L(T.overview)} title={L(T.highlights)} />
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="relative rounded-2xl bg-mist py-5 pe-5 ps-[4.75rem]">
                  <dt className="text-xs font-medium text-slate">
                    <span className="absolute start-5 top-5 grid size-10 place-items-center rounded-xl bg-white text-cyan-deep">
                      <f.icon size={18} aria-hidden="true" />
                    </span>
                    {f.label}
                  </dt>
                  <dd className="mt-0.5 font-semibold leading-6">{f.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {p.highlights.map((h) => (
                <li key={h.en} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium">
                  <Check size={15} className="text-cyan-deep" aria-hidden="true" />
                  {x(h)}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-3xl border border-line p-6 sm:p-8">
              <p className="meta mb-6 flex items-center gap-2 text-cyan-deep">
                <RouteIcon size={15} aria-hidden="true" /> {L(T.route)}
              </p>
              <RouteLine pkg={p} locale={locale} size="lg" />
            </div>
          </section>

          {/* Itinerary */}
          <section aria-labelledby="itinerary">
            <SectionHeading id="itinerary" title={L(T.itinerary)} lede={L(T.itineraryLede)} />
            <ol className="relative mt-10 space-y-4">
              <RouteProgress className="start-[1.5rem] top-6 bottom-6" />
              {p.itinerary.map((day) => {
                const kind = day.kind ?? 'tour';
                return (
                  <li key={day.day} className="relative flex gap-5">
                    <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full border border-gold-500/40 bg-white text-center leading-none shadow-[0_0_0_6px_var(--color-paper)]">
                      <span>
                        <span className="block text-[10px] text-slate">{L(T.day)}</span>
                        <span className="num text-base font-bold">{day.day}</span>
                      </span>
                    </span>
                    <div className={cn('min-w-0 flex-1 rounded-2xl p-5 sm:p-6', kind === 'pending' ? 'border border-dashed border-line' : 'bg-card')}>
                      <span className={cn('inline-block rounded-full px-3 py-0.5 text-[11px] font-semibold', kindTone[kind])}>{L(kindLabel[kind])}</span>
                      <h3 className="mt-2.5 text-lg font-semibold leading-snug">{x(day.title)}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate">{x(day.body)}</p>
                      {day.optional && (
                        <p className="mt-3 flex gap-2 rounded-xl bg-white px-4 py-3 text-sm leading-6 text-mada-navy">
                          <Info size={16} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
                          <span>
                            <strong className="font-semibold">{L(T.optional)}: </strong>
                            {x(day.optional)}
                          </span>
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Accommodation */}
          <section aria-labelledby="stay">
            <SectionHeading id="stay" title={L(T.stay)} lede={L(T.stayLede)} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {p.accommodation.map((a, i) => (
                <article key={i} className="rounded-3xl border border-line p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="flex items-center gap-2 text-lg font-semibold">
                      <BedDouble size={18} className="text-cyan-deep" aria-hidden="true" />
                      {x(a.city)}
                    </h3>
                    <span className="num rounded-full bg-mist px-3 py-1 text-xs font-semibold">
                      {a.nights} {nightsWord(a.nights)}
                    </span>
                  </div>
                  <p className="mt-4 font-medium">{x(a.category)}</p>
                  <dl className="mt-3 space-y-1.5 text-sm">
                    <div className="flex gap-2">
                      <dt className="text-slate">{L(T.room)}:</dt>
                      <dd className="font-medium">{x(a.room)}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-slate">{L(T.meals)}:</dt>
                      <dd className="font-medium">{x(a.meals)}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          {/* Transport */}
          <section aria-labelledby="transport">
            <SectionHeading id="transport" title={L(T.transport)} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {p.transport.map((t) => (
                <li key={t.en} className="flex items-start gap-3 rounded-2xl bg-mist p-5 text-sm font-medium leading-6">
                  <Plane size={17} className="mt-0.5 shrink-0 text-cyan-deep" aria-hidden="true" />
                  {x(t)}
                </li>
              ))}
            </ul>
          </section>

          {/* Included / excluded */}
          <section className="grid gap-6 md:grid-cols-2" aria-label={`${L(T.includes)} / ${L(T.excludes)}`}>
            <div className="rounded-3xl border border-line p-6 sm:p-8">
              <h2 className="text-xl font-semibold">{L(T.includes)}</h2>
              {p.includes.length ? (
                <ul className="mt-5 space-y-3 text-sm leading-6">
                  {p.includes.map((i) => (
                    <li key={i.en} className="flex gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mada-cyan/15 text-cyan-deep">
                        <Check size={13} aria-hidden="true" />
                      </span>
                      {x(i)}
                    </li>
                  ))}
                </ul>
              ) : null}
              {p.includes.length < 2 && <p className="mt-4 text-sm text-slate">{L(T.pendingIncl)}</p>}
            </div>
            <div className="rounded-3xl border border-line p-6 sm:p-8">
              <h2 className="text-xl font-semibold">{L(T.excludes)}</h2>
              {p.excludes.length ? (
                <ul className="mt-5 space-y-3 text-sm leading-6">
                  {p.excludes.map((i) => (
                    <li key={i.en} className="flex gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mada-navy/8 text-slate">
                        <X size={13} aria-hidden="true" />
                      </span>
                      {x(i)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-slate">{L(T.pendingExcl)}</p>
              )}
            </div>
          </section>

          {/* Good to know */}
          <section aria-labelledby="notes" className="rounded-3xl bg-mist p-6 sm:p-8">
            <h2 id="notes" className="text-xl font-semibold">{L(T.notes)}</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-7 text-mada-navy">
              {p.notes.map((n) => (
                <li key={n.en} className="flex gap-3">
                  <Info size={16} className="mt-1.5 shrink-0 text-cyan-deep" aria-hidden="true" />
                  {x(n)}
                </li>
              ))}
            </ul>
          </section>

          {/* Inquiry form */}
          <section id="request" aria-labelledby="request-title" className="scroll-mt-28 rounded-[2rem] border border-line p-6 sm:p-10">
            <h2 id="request-title" className="text-2xl font-semibold sm:text-3xl">{L(T.formTitle)}</h2>
            <p className="mt-2 text-sm text-slate">{L(T.formLede)}</p>
            <div className="mt-8">
              <PackageInquiryForm locale={locale} code={p.code} title={title} />
            </div>
          </section>
        </div>

        {/* Booking card */}
        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-28">
            <div className="rounded-[2rem] border border-card-line bg-card p-7 text-mada-navy">
              <p className="meta text-steel">{L(T.priceTitle)}</p>
              <div className="mt-3">
                <PriceTag price={p.price} locale={locale} />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate">{L(T.priceNote)}</p>
              <WaButton locale={locale} heading={L(T.waMessage)} fields={waFields} className="mt-6 h-12 w-full rounded-full text-sm">
                {L(T.book)}
              </WaButton>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-card-line pt-4 text-sm">
                <ShortlistButton slug={p.slug} locale={locale} />
                <ShareButton title={title} locale={locale} className="text-slate" />
              </div>
              <p className="mt-4 text-xs text-slate">
                {L(T.codeLabel)}: <span className="num" dir="ltr">{p.code}</span>
              </p>
            </div>
            <div className="rounded-[2rem] border border-line p-7">
              <h2 className="text-lg font-semibold">{L(T.customise)}</h2>
              <p className="mt-2 text-sm leading-6 text-slate">{L(T.customiseBody)}</p>
              <BuildTripLink href={`${localeHref(locale, '/plan')}?package=${p.slug}`} rtl={locale === 'ar'} className="mt-5 w-full justify-between">
                {L(T.customiseBuilder)}
              </BuildTripLink>
              <WaButton locale={locale} route="custom" heading={L(T.waChange)} fields={waFields} variant="outline" className="mt-3 h-11 w-full rounded-full text-sm">
                {L(T.customiseCta)}
              </WaButton>
            </div>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-mist py-20">
          <div className="shell">
            <SectionHeading eyebrow={L(T.packages)} title={L(T.related)} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <PackageCard
                  key={r.slug}
                  pkg={r}
                  locale={locale}
                  destinationName={x(destinationBySlug(r.destination)!.name)}
                  cover={coverOf(r.slug, r.destination, x(r.title))}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile booking bar (the floating WhatsApp button rises above it). */}
      <div className="mobile-action-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3 px-4">
          <div className="min-w-0 flex-1 text-sm">
            <p className="truncate font-semibold">{title}</p>
            <p className="text-xs text-slate">{p.price.verified ? tr(ui.price.from, locale) : tr(ui.price.onRequest, locale)}</p>
          </div>
          <WaButton locale={locale} heading={L(T.waMessage)} fields={waFields} className="h-11 shrink-0 rounded-full px-4 text-sm">
            {L(T.bookShort)}
          </WaButton>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TouristTrip',
            name: title,
            description: x(p.summary),
            url: `${siteConfig.url}/${locale}/packages/${p.slug}`,
            touristType: p.styles,
            provider: { '@type': 'TravelAgency', name: tr(siteConfig.name, locale), url: `${siteConfig.url}/${locale}` },
            itinerary: {
              '@type': 'ItemList',
              itemListElement: p.itinerary.map((day, i) => ({ '@type': 'ListItem', position: i + 1, name: `${L(T.day)} ${day.day}: ${x(day.title)}` })),
            },
            ...(p.price.verified && p.price.amount != null ? { offers: { '@type': 'Offer', price: p.price.amount, priceCurrency: p.price.currency } } : {}),
          }),
        }}
      />
    </div>
  );
}
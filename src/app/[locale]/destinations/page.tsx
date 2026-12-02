import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { InternalHero } from '@/components/ui/InternalHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Parallax, RevealFrame } from '@/components/motion/Parallax';
import { art, photoById } from '@/lib/content/media';
import { destinations as rawDestinations } from '@/lib/content/destinations';
import { publishedPackages } from '@/lib/content/packages';
import { localeHref, tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { ui } from '@/lib/ui';
import { TripStyle } from '@/lib/content/types';

type Tri = { ar: string; en: string; fr: string };

const t = {
  metaTitle: { ar: 'الوجهات', en: 'Destinations', fr: 'Destinations' },
  eyebrow: { ar: 'الوجهات', en: 'DESTINATIONS', fr: 'DESTINATIONS' },
  title: { ar: 'ست وجهات،', en: 'Six destinations,', fr: 'Six destinations,' },
  accent: { ar: 'تبدأ من ماليزيا.', en: 'starting with Malaysia.', fr: 'à commencer par la Malaisie.' },
  lede: {
    ar: 'ماليزيا وتايلاند وبالي وإندونيسيا وفيتنام وسنغافورة. تعرّف على كل وجهة، وقارن بينها، ثم اختر ما يناسب رحلتك.',
    en: 'Malaysia, Thailand, Bali, Indonesia, Vietnam and Singapore. Get to know each one, compare them, then pick what suits your trip.',
    fr: 'La Malaisie, la Thaïlande, Bali, l’Indonésie, le Vietnam et Singapour. Découvrez chaque destination, comparez-les, puis choisissez celle qui vous convient.',
  },
  action: { ar: 'تصفح الوجهات', en: 'Browse destinations', fr: 'Voir les destinations' },
  featured: { ar: 'وجهتنا الأولى', en: 'OUR HOME DESTINATION', fr: 'NOTRE DESTINATION PHARE' },
  featuredBody: {
    ar: 'رحلات ماليزيا ينفّذها فريق مدى بنفسه: الاستقبال، والتنقلات، والجولات اليومية، مع سائقين يتحدثون العربية.',
    en: 'Our own team runs every Malaysia trip: the airport welcome, transfers and daily tours, with Arabic-speaking drivers.',
    fr: 'Notre propre équipe organise chaque voyage en Malaisie : accueil, transferts et excursions, avec des chauffeurs arabophones.',
  },
  explore: { ar: 'اكتشف الوجهة', en: 'Explore', fr: 'Découvrir' },
  programsCount: { ar: 'برامج جاهزة', en: 'ready-made programs', fr: 'circuits prêts' },
  othersEyebrow: { ar: 'وجهات أخرى', en: 'MORE DESTINATIONS', fr: 'AUTRES DESTINATIONS' },
  othersTitle: { ar: 'مع شركاء محليين نثق بهم.', en: 'With local partners we trust.', fr: 'Avec des partenaires locaux de confiance.' },
  othersLede: {
    ar: 'في هذه الوجهات نعمل مع شركاء محليين، ونحجز لك الفنادق والطيران مباشرة، ونتابع رحلتك خطوة بخطوة.',
    en: 'Here we work with local partners, book your hotels and flights directly, and follow your trip step by step.',
    fr: 'Ici, nous travaillons avec des partenaires locaux, réservons directement vos hôtels et vols, et suivons votre voyage pas à pas.',
  },
  compare: { ar: 'قارن بين الوجهات', en: 'Compare destinations', fr: 'Comparer les destinations' },
  compareEyebrow: { ar: 'مقارنة سريعة', en: 'QUICK COMPARISON', fr: 'COMPARAISON RAPIDE' },
  dest: { ar: 'الوجهة', en: 'Destination', fr: 'Destination' },
  ops: { ar: 'التشغيل', en: 'Operation', fr: 'Organisation' },
  best: { ar: 'تناسب', en: 'Best for', fr: 'Idéal pour' },
  currency: { ar: 'العملة', en: 'Currency', fr: 'Monnaie' },
  tz: { ar: 'التوقيت', en: 'Time', fr: 'Heure' },
  halal: { ar: 'الطعام الحلال', en: 'Halal food', fr: 'Cuisine halal' },
  programs: { ar: 'برامج', en: 'Programs', fr: 'Circuits' },
} satisfies Record<string, Tri>;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang: Locale = locale === 'en' || locale === 'fr' ? locale : 'ar';
  return pageMeta(lang, '/destinations', tr(t.metaTitle, lang), tr(t.lede, lang), 'th-phangnga');
}

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const L = (v: Tri) => v[locale];
  const x = (v: { ar: string; en: string; fr: string }) =>
    tr({ ar: v.ar, en: v.en, fr: v.fr }, locale);

  const destinations = rawDestinations;
  const pkgs = publishedPackages();
  const count = (slug: string) => pkgs.filter((p) => p.destination === slug).length;
  const [malaysia, ...others] = [...destinations].sort((a, b) => a.priority - b.priority);
  const heroOf = (slug: keyof typeof art.destination) => photoById(art.destination[slug]?.hero);
  const my = heroOf('malaysia');
  const malaysiaHref = localeHref(locale, '/destinations/malaysia');

  return (
    <div className="bg-paper text-ink-900">
      <InternalHero
        curve="navy"
        locale={locale}
        eyebrow={L(t.eyebrow)}
        title={L(t.title)}
        accent={L(t.accent)}
        lede={L(t.lede)}
        image="/photos/destinations.jpeg"
        action={{ href: '#all-destinations', label: L(t.action) }}
      />

      {/* Malaysia — same layout style as the other destinations */}
      <section id="all-destinations" aria-labelledby="dest-malaysia" className="relative scroll-mt-24 bg-sand py-20 sm:py-28">
        <div className="shell">
          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <Parallax speed={0.22} aria-hidden="true" className="pointer-events-none absolute -top-14 end-0 -z-0 select-none">
              <span className="display-xl block whitespace-nowrap text-[clamp(4.5rem,12vw,11rem)] text-ink-900/[0.05]">{x(malaysia.name)}</span>
            </Parallax>
            <RevealFrame from="start" className="relative aspect-[16/11] overflow-hidden rounded-[1.75rem] shadow-[0_40px_70px_-45px_rgba(3,25,52,0.6)] lg:col-span-7">
              <Parallax speed={0.15} trigger="parent" className="absolute inset-x-0 -top-[9%] h-[118%]">
                <div data-reveal-media className="absolute inset-0">
                  {my && (
                    <Image
                      src={my.src}
                      alt={x(my.alt)}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      quality={70}
                      className="object-cover"
                      style={{ objectPosition: my.focal }}
                    />
                  )}
                </div>
              </Parallax>
            </RevealFrame>
            <div className="relative lg:col-span-5">
              <p className="num text-sm font-semibold tracking-[0.3em] text-gold-700">01</p>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-3 py-1 text-xs font-semibold text-ink-900/80">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-lagoon-600" />
                {L(t.featured)}
              </span>
              <Reveal as="h2" mode="lines" id="dest-malaysia" className="display-m mt-4">
                <Link href={malaysiaHref} className="transition-colors hover:text-lagoon-800">{x(malaysia.name)}</Link>
              </Reveal>
              <p className="lede mt-3 text-slate">{x(malaysia.tagline)}</p>
              <p className="mt-3 text-sm leading-7 text-slate">{L(t.featuredBody)}</p>
              <p className="mt-3 text-sm text-slate">
                {count('malaysia') > 0 ? `${count('malaysia')} ${L(t.programsCount)}` : ''}
              </p>
              <Link href={malaysiaHref} className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-lagoon-800">
                <span className="link-underline">{L(t.explore)} {x(malaysia.name)}</span>
                <span className="grid size-9 place-items-center rounded-full border border-lagoon-800/30 transition-all duration-500 group-hover:rotate-45 group-hover:bg-lagoon-800 group-hover:text-white rtl:-scale-x-100">
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other destinations — an editorial sequence, alternating sides */}
      <section aria-labelledby="others-h" className="relative bg-sand py-20 sm:py-28">
        <div className="shell">
          <SectionHeading id="others-h" eyebrow={L(t.othersEyebrow)} title={L(t.othersTitle)} lede={L(t.othersLede)} />
          <ol className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
            {others.map((d, i) => {
              const photo = heroOf(d.slug);
              const flip = i % 2 === 1;
              const href = localeHref(locale, `/destinations/${d.slug}`);
              return (
                <li key={d.slug} className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  <Parallax speed={0.22} aria-hidden="true" className={`pointer-events-none absolute -top-14 -z-0 select-none ${flip ? 'start-0' : 'end-0'}`}>
                    <span className="display-xl block whitespace-nowrap text-[clamp(4.5rem,12vw,11rem)] text-ink-900/[0.05]">{x(d.name)}</span>
                  </Parallax>
                  <RevealFrame from={flip ? 'center' : 'start'} className={`relative aspect-[16/11] overflow-hidden rounded-[1.75rem] shadow-[0_40px_70px_-45px_rgba(3,25,52,0.6)] lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                    <Parallax speed={0.15} trigger="parent" className="absolute inset-x-0 -top-[9%] h-[118%]">
                      <div data-reveal-media className="absolute inset-0">
                        {photo && <Image src={photo.src} alt={x(photo.alt)} fill sizes="(min-width: 1024px) 55vw, 100vw" quality={70} className="object-cover" style={{ objectPosition: photo.focal }} />}
                      </div>
                    </Parallax>
                  </RevealFrame>
                  <div className={`relative lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                    <p className="num text-sm font-semibold tracking-[0.3em] text-gold-700">{String(i + 2).padStart(2, '0')}</p>
                    <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-3 py-1 text-xs font-semibold text-ink-900/80">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-lagoon-600" />
                      {tr(ui.common.partnerOps, locale)}
                    </span>
                    <h3 className="display-m mt-4">
                      <Link href={href} className="transition-colors hover:text-lagoon-800">{x(d.name)}</Link>
                    </h3>
                    <p className="lede mt-3 text-slate">{x(d.tagline)}</p>
                    <p className="mt-3 text-sm text-slate">{count(d.slug) > 0 ? `${count(d.slug)} ${L(t.programsCount)}` : ''}</p>
                    <Link href={href} className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-lagoon-800">
                      <span className="link-underline">{L(t.explore)} {x(d.name)}</span>
                      <span className="grid size-9 place-items-center rounded-full border border-lagoon-800/30 transition-all duration-500 group-hover:rotate-45 group-hover:bg-lagoon-800 group-hover:text-white rtl:-scale-x-100">
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Comparison */}
      <section aria-labelledby="cmp-h" className="py-20 sm:py-28">
        <div className="shell">
          <SectionHeading eyebrow={L(t.compareEyebrow)} title={L(t.compare)} id="cmp-h" />
          <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-white" role="region" aria-labelledby="cmp-h" tabIndex={0}>
            <table className="w-full min-w-[56rem] border-collapse text-start text-sm">
              <thead className="bg-card">
                <tr className="text-slate">
                  {[t.dest, t.ops, t.best, t.currency, t.tz, t.halal, t.programs].map((h) => (
                    <th key={h.en} scope="col" className="px-5 py-4 text-start font-semibold">
                      {L(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {destinations.map((d) => (
                  <tr key={d.slug} className="border-t border-line align-top">
                    <th scope="row" className="px-5 py-5 text-start">
                      <Link href={localeHref(locale, `/destinations/${d.slug}`)} className="text-base font-bold hover:text-cyan-deep">
                        {x(d.name)}
                      </Link>
                    </th>
                    <td className="px-5 py-5">
                      {d.slug === 'malaysia' ? L(t.featured) : tr(ui.common.partnerOps, locale)}
                    </td>
                    <td className="px-5 py-5">{(d.tripStyles as TripStyle[]).slice(0, 4).map((s: TripStyle) => tr(ui.styles[s], locale)).join(' · ')}</td>
                    <td className="px-5 py-5">{x(d.practical.currency)}</td>
                    <td className="num px-5 py-5">{x(d.practical.timeZoneLabel)}</td>
                    <td className="px-5 py-5 text-slate">{x(d.practical.halalFood)}</td>
                    <td className="num px-5 py-5">{count(d.slug) || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { InternalHero } from '@/components/ui/InternalHero';
import { guides, guideCoverId } from '@/lib/content/guides';
import { destinationBySlug } from '@/lib/content/destinations';
import { art, photoById } from '@/lib/content/media';
import { localeHref, tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

type Tri = { ar: string; en: string; fr: string };

const t = {
  metaTitle: { ar: 'أدلة السفر', en: 'Travel guides', fr: 'Guides de voyage' },
  eyebrow: { ar: 'أدلة السفر', en: 'TRAVEL GUIDES', fr: 'GUIDES DE VOYAGE' },
  title: { ar: 'قبل أن', en: 'Before', fr: 'Avant de' },
  accent: { ar: 'تسافر.', en: 'you go.', fr: 'partir.' },
  lede: {
    ar: 'أدلة قصيرة وعملية: المسارات، والمواسم، والتنقل، والطعام الحلال.',
    en: 'Short, practical guides: routes, seasons, getting around and halal food.',
    fr: 'Des guides courts et pratiques : itinéraires, saisons, déplacements et cuisine halal.',
  },
  min: { ar: 'دقائق قراءة', en: 'min read', fr: 'min de lecture' },
  all: { ar: 'كل الوجهات', en: 'All destinations', fr: 'Toutes destinations' },
  read: { ar: 'اقرأ الدليل', en: 'Read the guide', fr: 'Lire le guide' },
  browse: { ar: 'تصفح الأدلة', en: 'Browse the guides', fr: 'Parcourir les guides' },
  featured: { ar: 'دليل مميز', en: 'Featured guide', fr: 'Guide à la une' },
  guidesWord: { ar: 'أدلة', en: 'guides', fr: 'guides' },
} satisfies Record<string, Tri>;

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, '/guides', t.metaTitle[locale], t.lede[locale], 'my-cameron');
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (v: Tri) => v[locale];
  const x = (v: { ar: string; en: string; fr: string }) => tr(v, locale);

  const items = guides.map((g) => {
    const d = g.destination ? destinationBySlug(g.destination)! : null;
    const photo = photoById(guideCoverId(g, (slug) => art.destination[slug].hero));
    return { g, d, photo, tag: d ? x(d.name) : L(t.all), href: localeHref(locale, `/guides/${g.slug}`) };
  });
  const [lead, ...rest] = items;
  const totalMinutes = guides.reduce((n, g) => n + g.readingMinutes, 0);
  const arrow = locale === 'ar' ? '←' : '→';

  return (
    <div className="bg-paper text-mada-navy">
      <InternalHero
        locale={locale}
        eyebrow={L(t.eyebrow)}
        title={L(t.title)}
        accent={L(t.accent)}
        lede={L(t.lede)}
        image="/photos/my-cameron.jpg"
        curve="mist"
        objectPosition="50% 55%"
        action={{ href: '#guides', label: L(t.browse) }}
      >
        <p className="flex items-center gap-3 text-sm text-white/80">
          <Clock size={15} aria-hidden="true" className="text-gold-300" />
          <span>
            <span className="num">{guides.length}</span> {L(t.guidesWord)} · <span className="num">{totalMinutes}</span> {L(t.min)}
          </span>
        </p>
      </InternalHero>

      <div id="guides" className="scroll-mt-24">
        {/* Lead story */}
        <section className="pb-10 pt-16 sm:pt-24">
          <div className="shell">
            <Link href={lead.href} className="group relative block overflow-hidden rounded-[2.25rem] bg-ink-900 text-white">
              <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]">
                {lead.photo && (
                  <Image src={lead.photo.src} alt={x(lead.photo.alt)} fill sizes="(min-width: 1280px) 1240px, 100vw" quality={72} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" style={{ objectPosition: lead.photo.focal }} />
                )}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/35 to-transparent" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink-950/60 to-transparent rtl:bg-gradient-to-l" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 lg:p-14">
                <p className="meta flex flex-wrap items-center gap-3 text-gold-300">
                  <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
                  {L(t.featured)} · {lead.tag}
                </p>
                <h2 className="guide-feature-title mt-5 max-w-[18ch]">{x(lead.g.title)}</h2>
                <p className="lede mt-4 max-w-xl text-white/80">{x(lead.g.excerpt)}</p>
                <p className="mt-7 flex flex-wrap items-center gap-6 text-sm">
                  <span className="hero-action inline-flex items-center gap-4 border-b border-white/40 pb-2 font-semibold group-hover:border-lagoon-300 group-hover:text-lagoon-300">
                    {L(t.read)} <span aria-hidden="true" className="hero-action-arrow">{arrow}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-white/70">
                    <Clock size={13} aria-hidden="true" />
                    <span className="num">{lead.g.readingMinutes}</span> {L(t.min)}
                  </span>
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* The other guides, as alternating spreads */}
        <section className="pb-20 pt-6 sm:pb-28">
          <ol className="shell divide-y divide-line">
            {rest.map((it, i) => (
              <li key={it.g.slug} className="py-12 sm:py-16">
                <Link href={it.href} className={`group grid items-center gap-8 lg:grid-cols-12 lg:gap-14 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] lg:col-span-7">
                    {it.photo && (
                      <Image src={it.photo.src} alt={x(it.photo.alt)} fill sizes="(min-width: 1024px) 58vw, 100vw" quality={70} className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" style={{ objectPosition: it.photo.focal }} />
                    )}
                    <span className="absolute start-5 top-5 rounded-full bg-ink-900/60 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">{it.tag}</span>
                  </div>
                  <div className="lg:col-span-5">
                    <span aria-hidden="true" className="guide-index-num">{String(i + 2).padStart(2, '0')}</span>
                    <h2 className="guide-spread-title mt-6 transition-colors duration-300 group-hover:text-lagoon-800">{x(it.g.title)}</h2>
                    <p className="mt-4 max-w-md leading-7 text-slate">{x(it.g.excerpt)}</p>
                    <p className="mt-7 flex flex-wrap items-center gap-6 text-sm">
                      <span className="inline-flex items-center gap-3 font-semibold text-lagoon-800">
                        {L(t.read)}
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{arrow}</span>
                      </span>
                      <span className="flex items-center gap-1.5 text-slate">
                        <Clock size={13} aria-hidden="true" />
                        <span className="num">{it.g.readingMinutes}</span> {L(t.min)}
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock } from 'lucide-react';
import { InternalHero } from '@/components/ui/InternalHero';
import { guides, guideBySlug, guideCoverId } from '@/lib/content/guides';
import { GuideContents } from '@/components/guides/GuideContents';
import { GuideTripCta } from '@/components/guides/GuideTripCta';
import Image from 'next/image';
import { destinationBySlug } from '@/lib/content/destinations';
import { art, photoById } from '@/lib/content/media';
import { LOCALES, localeHref, tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { ui } from '@/lib/ui';

 

type Tri = { ar: string; en: string; fr: string };

const t = {
  guides: { ar: 'أدلة السفر', en: 'Travel guides', fr: 'Guides de voyage' },
  general: { ar: 'دليل عام', en: 'GENERAL GUIDE', fr: 'GUIDE GÉNÉRAL' },
  updated: { ar: 'آخر تحديث', en: 'Updated', fr: 'Mis à jour' },
  contents: { ar: 'المحتويات', en: 'Contents', fr: 'Sommaire' },
  explore: { ar: 'اكتشف', en: 'Explore', fr: 'Découvrir' },
  more: { ar: 'أدلة أخرى', en: 'More guides', fr: 'Autres guides' },
  min: { ar: 'دقائق قراءة', en: 'min read', fr: 'min de lecture' },
  askTitle: { ar: 'عندك سؤال عن رحلتك؟', en: 'Have a question about your trip?', fr: 'Une question sur votre voyage ?' },
  askBody: { ar: 'راسلنا عبر واتساب ونرد عليك فوراً.', en: 'Message us on WhatsApp and we will reply right away.', fr: 'Écrivez-nous sur WhatsApp, nous répondons tout de suite.' },
} satisfies Record<string, Tri>;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => guides.map((g) => ({ locale, slug: g.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const g = guideBySlug(slug);
  if (!g) return {};
  return pageMeta(locale, `/guides/${slug}`, tr(g.title, locale), tr(g.excerpt, locale), guideCoverId(g, (d) => art.destination[d].hero));
}

export default async function GuidePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const g = guideBySlug(slug);
  if (!g) notFound();
  const L = (v: Tri) => v[locale];
  const x = (v: { ar: string; en: string; fr: string }) => tr(v, locale);
  const d = g.destination ? destinationBySlug(g.destination)! : null;
  const photo = photoById(guideCoverId(g, (slug) => art.destination[slug].hero));
  const updated = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : locale === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'long' }).format(new Date(g.updated));
  const others = guides.filter((o) => o.slug !== g.slug).slice(0, 3);

  return (
    <div className="bg-white text-mada-navy">
      <InternalHero
        locale={locale}
        eyebrow={d ? x(d.name) : L(t.general)}
        title={x(g.title)}
        lede={x(g.excerpt)}
        image={photo?.src ?? '/photos/default.webp'}
        imageAlt={photo ? x(photo.alt) : ''}
        objectPosition={photo?.focal ?? 'center'}
        breadcrumb={
          <Link href={localeHref(locale, '/guides')}>
            {L(t.guides)}
          </Link>
        }
      />
      <article className="py-16 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <GuideContents label={L(t.contents)} items={g.sections.map((sec, i) => ({ id: `s${i}`, title: x(sec.heading) }))} />
              <p className="mt-8 flex items-center gap-2 text-xs text-slate">
                <Clock size={13} aria-hidden="true" />
                <span className="num">{g.readingMinutes}</span> {L(t.min)} · {L(t.updated)} {updated}
              </p>
            </div>
          </aside>
          <div className="lg:col-span-8 lg:col-start-5">
            {g.sections.map((sec, i) => (
              <section key={i} id={`s${i}`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0 sm:py-12">
                <div className="flex items-baseline gap-5">
                  <span aria-hidden="true" className="num shrink-0 text-sm font-semibold text-gold-700">{String(i + 1).padStart(2, '0')}</span>
                  <div className="min-w-0">
                    <h2 className="guide-spread-title">{x(sec.heading)}</h2>
                    <div className={i === 0 ? 'guide-prose' : undefined}>
                      <p className="mt-5 text-lg leading-[1.9] text-ink-900/85">{x(sec.body)}</p>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>

      <div className="shell pb-20">
        <GuideTripCta
          locale={locale}
          photo={photo ? { src: photo.src, focal: photo.focal } : null}
          heading={`${tr(ui.wa.greeting, locale)} ${x(g.title)}`}
          destination={d ? { slug: d.slug, name: x(d.name) } : null}
        />
      </div>

      <section className="bg-paper py-20">
        <div className="shell">
          <p className="meta flex items-center gap-3 text-gold-800">
            <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
            {L(t.more)}
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((o) => {
              const op = photoById(guideCoverId(o, (slug) => art.destination[slug].hero));
              return (
                <li key={o.slug}>
                  <Link href={localeHref(locale, `/guides/${o.slug}`)} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                      {op && <Image src={op.src} alt={x(op.alt)} fill sizes="(min-width: 768px) 33vw, 100vw" quality={66} className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" style={{ objectPosition: op.focal }} />}
                    </div>
                    <p className="mt-5 text-lg font-semibold leading-snug transition-colors duration-300 group-hover:text-lagoon-800">{x(o.title)}</p>
                    <p className="mt-2 text-sm leading-6 text-slate">{x(o.excerpt)}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: x(g.title), description: x(g.excerpt), dateModified: g.updated, inLanguage: locale }),
        }}
      />
    </div>
  );
}
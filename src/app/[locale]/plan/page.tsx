import type { Metadata } from 'next';
import { CalendarClock, CreditCard, MessageCircle } from 'lucide-react';
import { TripBuilder, type BuilderPackage } from '@/components/builder/TripBuilder';
import { InternalHero } from '@/components/ui/InternalHero';
import { builderCatalog, CITY_BY_ENGLISH_NAME } from '@/lib/builder/catalog';
import { publishedPackages } from '@/lib/content/packages';
import { tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

 

type Tri = { ar: string; en: string; fr: string };

const t = {
  metaTitle: { ar: 'صمّم برنامجك', en: 'Build your trip', fr: 'Créer votre voyage' },
  metaDescription: {
    ar: 'صمّم برنامج رحلتك بنفسك: اختر الخدمات والمدن والليالي والفنادق والجولات، وشاهد برنامجك يوماً بيوم، ثم أرسله إلى مدى عبر واتساب.',
    en: 'Build your own trip program: choose the services, cities, nights, hotels and tours, see your day-by-day plan, then send it to MADA on WhatsApp.',
    fr: 'Créez votre programme : services, villes, nuits, hôtels et excursions, voyez votre plan jour par jour, puis envoyez-le à MADA sur WhatsApp.',
  },
  eyebrow: { ar: 'صمّم برنامجك', en: 'BUILD YOUR TRIP', fr: 'CRÉEZ VOTRE VOYAGE' },
  title: { ar: 'برنامجك المقترح،', en: 'Your proposed program,', fr: 'Votre programme,' },
  accent: { ar: 'في دقائق.', en: 'in minutes.', fr: 'en quelques minutes.' },
  lede: {
    ar: 'اختر ما تحتاجه، ورتّب مدنك ولياليك، ونرتّب نحن التنقلات والجولات يوماً بيوم. ثم أرسل البرنامج إلينا ونرد عليك بالسعر.',
    en: 'Choose what you need and set your cities and nights. We lay out the transfers and tours day by day. Send it to us and we reply with the price.',
    fr: 'Choisissez vos services, vos villes et vos nuits. Nous organisons transferts et excursions jour par jour. Envoyez-le-nous, nous répondons avec le prix.',
  },
  action: { ar: 'ابدأ الآن', en: 'Start now', fr: 'Commencer' },
  promises: [
    { icon: CalendarClock, text: { ar: 'البرامج المخصصة تُجهَّز خلال 24 ساعة', en: 'Custom programs ready within 24 hours', fr: 'Programmes sur mesure prêts sous 24 heures' } },
    { icon: MessageCircle, text: { ar: 'رد فوري عبر واتساب', en: 'Immediate WhatsApp reply', fr: 'Réponse immédiate sur WhatsApp' } },
    { icon: CreditCard, text: { ar: 'لا دفع عبر الموقع', en: 'No payment on this website', fr: 'Aucun paiement sur ce site' } },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, '/plan', t.metaTitle[locale], t.metaDescription[locale], 'my-langkawi-paddy');
}

export default async function PlanPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const L = (v: Tri) => v[locale];
  const cities = builderCatalog(locale);
  const packages: BuilderPackage[] = publishedPackages().map((pkg) => ({
    slug: pkg.slug,
    code: pkg.code,
    title: tr(pkg.title, locale),
    destination: pkg.destination,
    stays: pkg.route.map((r) => ({ city: CITY_BY_ENGLISH_NAME[r.city.en] ?? 'kuala-lumpur', nights: r.nights })),
  }));

  return (
    <div className="bg-mist text-mada-navy">
      <InternalHero
        locale={locale}
        eyebrow={L(t.eyebrow)}
        title={L(t.title)}
        accent={L(t.accent)}
        lede={L(t.lede)}
        image="/photos/travel-concept-with-map-plane.jpg"
        size="md"
        curve="mist"
        action={{ href: '#builder', label: L(t.action) }}
      >
        <ul className="flex flex-wrap gap-2">
          {t.promises.map((pr) => (
            <li key={pr.text.en} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm backdrop-blur-sm">
              <pr.icon size={15} className="text-mada-cyan" aria-hidden="true" />
              {L(pr.text)}
            </li>
          ))}
        </ul>
      </InternalHero>
      <section id="builder" className="scroll-mt-24 pb-24 pt-10">
        <div className="shell">
          <TripBuilder locale={locale} cities={cities} packages={packages} />
        </div>
      </section>
    </div>
  );
}
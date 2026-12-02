import type { Metadata } from 'next';
import { PackageBrowser } from '@/components/packages/PackageBrowser';
import type { PackageCover } from '@/components/packages/PackageCard';
import { InternalHero } from '@/components/ui/InternalHero';
import { destinations } from '@/lib/content/destinations';
import { art } from '@/lib/content/media';
import { publishedPackages } from '@/lib/content/packages';
import { tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

const copy = {
  ar: {
    metaTitle: 'البرامج السياحية',
    metaDescription:
      'برامج سياحية في ماليزيا وتايلاند بتفاصيلها الكاملة: البرنامج يوماً بيوم، والإقامة، والتنقلات، وما يشمله السعر وما لا يشمله. اطلب السعر عبر واتساب.',
    eyebrow: 'البرامج السياحية',
    title: 'برامج جاهزة',
    accent: 'بكل تفاصيلها.',
    lede: 'اختر برنامجاً واطّلع على كل يوم فيه: المدن، والجولات، والإقامة، والتنقلات، وما يشمله السعر. ويمكننا تعديل أي برنامج ليناسبك.',
    explore: 'تصفح البرامج',
  },
  en: {
    metaTitle: 'Travel packages',
    metaDescription:
      'Travel packages in Malaysia and Thailand with every detail: day-by-day itinerary, accommodation, transport, and what is and is not included. Ask for the price on WhatsApp.',
    eyebrow: 'TRAVEL PACKAGES',
    title: 'Ready-made trips,',
    accent: 'every detail included.',
    lede: 'Pick a program and see each day: the cities, tours, accommodation, transport and what the price covers. We can also adjust any program to suit you.',
    explore: 'Browse the programs',
  },
  fr: {
    metaTitle: 'Circuits',
    metaDescription:
      'Des circuits en Malaisie et en Thaïlande en détail : programme jour par jour, hébergement, transports, ce qui est inclus ou non. Demandez le prix sur WhatsApp.',
    eyebrow: 'NOS CIRCUITS',
    title: 'Des voyages prêts,',
    accent: 'tout en détail.',
    lede: 'Choisissez un circuit et découvrez chaque journée : villes, excursions, hébergement, transports et ce que comprend le prix. Nous pouvons aussi adapter chaque programme.',
    explore: 'Voir les circuits',
  },
} satisfies Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    explore: string;
  }
>;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = copy[locale];
  return pageMeta(locale, '/packages', t.metaTitle, t.metaDescription, 'packages');
}

export default async function PackagesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = copy[locale];
  const packages = publishedPackages();
  const dests = destinations.map((d) => ({ slug: d.slug, name: d.name }));
  const covers: Record<string, PackageCover> = {};

  for (const p of packages) {
    covers[p.slug] = {
      src: art.packageCover[p.slug] ?? '/hero/packages.webp',
      alt: tr(p.title, locale),
    };
  }

  return (
    <div className="bg-mist">
      <InternalHero
        locale={locale}
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent}
        lede={t.lede}
        image="/hero/packages.webp"
        curve="mist"
        action={{ href: '#packages', label: t.explore }}
      />

      <section id="packages" className="scroll-mt-24 pb-24 pt-12 md:pb-28">
        <div className="shell">
          <PackageBrowser
            packages={packages}
            destinations={dests}
            covers={covers}
            locale={locale}
          />
        </div>
      </section>
    </div>
  );
}
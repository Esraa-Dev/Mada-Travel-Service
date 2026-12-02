import type { Metadata } from 'next';
import { CompareTable } from '@/components/packages/CompareTable';
import { publishedPackages } from '@/lib/content/packages';
import { destinations } from '@/lib/content/destinations';
import type { Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';


 

const t = {
  eyebrow: { ar: 'المقارنة', en: 'COMPARE', fr: 'COMPARER' },
  title: { ar: 'قارن البرامج جنباً إلى جنب', en: 'Compare programs side by side', fr: 'Comparez les circuits côte à côte' },
  lede: {
    ar: 'اختر حتى ثلاثة برامج من صفحة البرامج بزر «أضف للمقارنة». تُحفظ قائمتك على هذا الجهاز فقط.',
    en: 'Pick up to three programs on the packages page with the “Compare” button. Your list is saved on this device only.',
    fr: 'Choisissez jusqu’à trois circuits sur la page des circuits avec le bouton « Comparer ». Votre liste est enregistrée sur cet appareil uniquement.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return { ...pageMeta(locale, '/compare', t.title[locale], t.lede[locale]), robots: { index: false } };
}

export default async function ComparePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <div className="bg-mist text-mada-navy">
      <section className="bg-mada-navy pb-16 pt-36 text-white">
        <div className="shell">
          <p className="rise-in meta text-mada-cyan">{t.eyebrow[locale]}</p>
          <h1 className="rise-in mt-4 text-4xl font-light tracking-tight sm:text-6xl" style={{ '--rise-order': 1 } as React.CSSProperties}>
            {t.title[locale]}
          </h1>
          <p className="rise-in mt-5 max-w-2xl text-white/80" style={{ '--rise-order': 2 } as React.CSSProperties}>
            {t.lede[locale]}
          </p>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="shell">
          <CompareTable packages={publishedPackages()} destinations={destinations.map((d) => ({ slug: d.slug, name: d.name }))} locale={locale} />
        </div>
      </section>
    </div>
  );
}

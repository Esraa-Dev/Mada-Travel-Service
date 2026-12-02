import type { Metadata } from 'next';
import { ProgramView } from '@/components/builder/ProgramView';
import { builderCatalog } from '@/lib/builder/catalog';
import type { Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

 

const t = {
  title: { ar: 'البرنامج المقترح', en: 'Proposed program', fr: 'Programme proposé' },
  lede: {
    ar: 'برنامج رحلة صمّمه أحد مسافرينا. أرسله إلى فريق مدى عبر واتساب ليصلك السعر والتأكيد.',
    en: 'A trip program built by one of our travellers. Send it to the MADA team on WhatsApp for the price and confirmation.',
    fr: 'Un programme de voyage créé par un voyageur. Envoyez-le à l’équipe MADA sur WhatsApp pour le prix et la confirmation.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  // Personal programs are never indexed.
  return { ...pageMeta(locale, '/plan/view', t.title[locale], t.lede[locale]), robots: { index: false, follow: false } };
}

export default async function ProgramViewPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <div className="bg-mist text-mada-navy">
      <section className="no-print bg-mada-navy pb-14 pt-36 text-white">
        <div className="shell">
          <p className="meta text-mada-cyan">MADA TRAVEL</p>
          <h1 className="mt-3 text-4xl font-light tracking-tight sm:text-5xl">{t.title[locale]}</h1>
          <p className="mt-4 max-w-2xl text-white/80">{t.lede[locale]}</p>
        </div>
      </section>
      <section className="py-10 sm:py-14">
        <div className="shell">
          <ProgramView locale={locale} cities={builderCatalog(locale)} />
        </div>
      </section>
    </div>
  );
}
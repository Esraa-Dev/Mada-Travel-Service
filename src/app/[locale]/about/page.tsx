import type { Metadata } from 'next';
import { Handshake, Plane, Route } from 'lucide-react';
import { InternalHero } from '@/components/ui/InternalHero';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { ui } from '@/lib/ui';
import WhyChooseMada from '@/components/home/WhyChooseMada';

const copy = {
  ar: {
    metaTitle: 'مـن نـحـن',
    metaDescription:
      'تعرّف على مدى للسياحة والسفر: خمس سنوات من تنظيم الرحلات، وتشغيل مباشر في ماليزيا، وحجوزات فنادق وطيران مباشرة، ودعم بالعربية على مدار الساعة.',
    eyebrow: 'من نحن',
    title: 'نرتّــب رحلتـك',
    accent: 'كـمـا تحــبــهـــــا.',
    lede: 'مدى شركة سياحة وسفر تنظّم الرحلات في ماليزيا وجنوب شرق آسيا. نهتم بالإقامة والطيران والتنقلات والجولات، لتستمتع أنت برحلتك.',
    yearsLabel: 'سنوات من الخبرة في السياحة',
    yearsNote: 'تنظيم رحلات على أرض الواقع',
    action: 'تعرّف على قصتنا',
    storyEyebrow: 'قصتنا',
    storyTitle: 'خمس سنوات من ترتيب الرحلات',
    story: [
      'بدأت مدى بفكرة بسيطة: أن يجد المسافر جهة واحدة ترتّب له رحلته كاملة، بدل التنقل بين حجوزات متفرقة لا يربطها أحد.',
      'على مدى خمس سنوات، كبرت هذه الفكرة إلى فريق يعرف وجهاته جيداً. اليوم ننفّذ رحلات ماليزيا بأنفسنا على أرض الواقع، ونعمل مع شركاء محليين موثوقين في باقي الوجهات، ونحجز الفنادق والطيران مباشرة.',
      'وما زالت طريقتنا كما هي: نسمع منك أولاً، ثم نجهّز برنامجاً واضحاً، ونبقى معك بالعربية حتى تعود إلى بيتك.',
    ],
    modelEyebrow: 'كيف نعمل',
    modelTitle: 'فريق واحد يتابع رحلتك من البداية للنهاية.',
    model: [
      {
        title: 'ماليزيا بإدارتنا المباشرة',
        body: 'رحلات ماليزيا ينفّذها فريق مدى بنفسه: الاستقبال والتنقلات والجولات اليومية.',
      },
      {
        title: 'شركاء محليون في باقي الوجهات',
        body: 'في تايلاند وبالي وإندونيسيا وفيتنام وسنغافورة نعمل مع شركاء محليين موثوقين، ونتابع رحلتك معهم خطوة بخطوة.',
      },
      {
        title: 'الفنادق والطيران مباشرة',
        body: 'نحجز الفنادق وتذاكر الطيران بأنفسنا، فتعرف ما الذي حُجز لك ومتى.',
      },
    ],
    whyEyebrow: 'لماذا مدى',
  },
  en: {
    metaTitle: 'About MADA Travel',
    metaDescription:
      'Meet MADA Travel: five years of arranging trips, our own team running Malaysia trips on the ground, direct hotel and flight bookings, and 24/7 Arabic-speaking support.',
    eyebrow: 'ABOUT MADA TRAVEL',
    title: 'We arrange your trip',
    accent: 'the way you like it.',
    lede: 'MADA is a travel company organising trips in Malaysia and across Southeast Asia. We take care of stays, flights, transfers and tours, so you can simply enjoy the journey.',
    yearsLabel: 'years of travel experience',
    yearsNote: 'Trips run on the ground',
    action: 'Read our story',
    storyEyebrow: 'OUR STORY',
    storyTitle: 'Five years of arranging trips',
    story: [
      'MADA started with a simple idea: travellers should have one team that arranges the whole trip, instead of juggling separate bookings that nobody connects.',
      'Over five years, that idea has grown into a team that knows its destinations well. Today we run our Malaysia trips ourselves, work with trusted local partners in our other destinations, and book hotels and flights directly.',
      'Our approach has not changed: we listen first, prepare a clear program, and stay with you, in Arabic, until you are home.',
    ],
    modelEyebrow: 'HOW WE WORK',
    modelTitle: 'One team looks after your trip from start to finish.',
    model: [
      {
        title: 'Malaysia, run by us',
        body: 'Our own team handles Malaysia trips: airport welcome, transfers and daily tours.',
      },
      {
        title: 'Local partners elsewhere',
        body: 'In Thailand, Bali, Indonesia, Vietnam and Singapore we work with trusted local partners and follow your trip with them step by step.',
      },
      {
        title: 'Hotels and flights, booked directly',
        body: 'We book hotels and flights ourselves, so you know exactly what is booked and when.',
      },
    ],
    whyEyebrow: 'WHY CHOOSE MADA',
  },
  fr: {
    metaTitle: 'À propos de MADA Travel',
    metaDescription:
      'Découvrez MADA Travel : cinq ans d’organisation de voyages, une équipe qui gère elle-même les voyages en Malaisie, des réservations d’hôtels et de vols en direct et une assistance en arabe 24h/24.',
    eyebrow: 'À PROPOS DE MADA TRAVEL',
    title: 'Nous organisons votre voyage',
    accent: 'comme vous l’aimez.',
    lede: 'MADA est une agence de voyages qui organise des séjours en Malaisie et en Asie du Sud-Est. Nous nous occupons de l’hébergement, des vols, des transferts et des excursions : il ne vous reste qu’à profiter.',
    yearsLabel: 'ans d’expérience dans le voyage',
    yearsNote: 'Des voyages organisés sur le terrain',
    action: 'Lire notre histoire',
    storyEyebrow: 'NOTRE HISTOIRE',
    storyTitle: 'Cinq ans à organiser des voyages',
    story: [
      'MADA est née d’une idée simple : le voyageur devrait avoir une seule équipe qui organise tout son voyage, plutôt que des réservations dispersées que personne ne relie.',
      'En cinq ans, cette idée est devenue une équipe qui connaît bien ses destinations. Aujourd’hui, nous gérons nous-mêmes nos voyages en Malaisie, nous travaillons avec des partenaires locaux de confiance ailleurs et nous réservons hôtels et vols en direct.',
      'Notre façon de faire n’a pas changé : nous vous écoutons d’abord, préparons un programme clair et restons à vos côtés, en arabe, jusqu’à votre retour.',
    ],
    modelEyebrow: 'NOTRE FONCTIONNEMENT',
    modelTitle: 'Une seule équipe suit votre voyage du début à la fin.',
    model: [
      {
        title: 'La Malaisie, gérée par nous',
        body: 'Notre propre équipe s’occupe des voyages en Malaisie : accueil à l’aéroport, transferts et excursions.',
      },
      {
        title: 'Des partenaires locaux ailleurs',
        body: 'En Thaïlande, à Bali, en Indonésie, au Vietnam et à Singapour, nous travaillons avec des partenaires locaux de confiance et suivons votre voyage avec eux.',
      },
      {
        title: 'Hôtels et vols réservés en direct',
        body: 'Nous réservons nous-mêmes hôtels et vols : vous savez exactement ce qui est réservé, et quand.',
      },
    ],
    whyEyebrow: 'POURQUOI MADA',
  },
} satisfies Record<Locale, unknown>;

const MODEL_ICONS = [Route, Handshake, Plane];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = copy[locale];
  return pageMeta(locale, '/about', t.metaTitle, t.metaDescription, 'about');
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = copy[locale];
  const isArabic = locale === 'ar';

  return (
    <div className="bg-paper text-ink-900">
      <InternalHero
        locale={locale}
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent}
        lede={t.lede}
        image="/hero/about.webp"
        mirror={!isArabic}
        action={{ href: '#story', label: t.action }}
        sections={[
          { id: 'story', label: t.storyEyebrow },
          { id: 'how-we-work', label: t.modelEyebrow },
          { id: 'why-mada', label: t.whyEyebrow },
        ]}
      >
        <div className="flex items-center gap-4 border-s border-gold-300/50 ps-5">
          <span className="num text-4xl font-semibold tracking-tight text-gold-600">
            05
          </span>
          <div>
            <p className="text-sm font-semibold text-paper">{t.yearsLabel}</p>
            <p className="mt-0.5 text-xs text-paper/75">{t.yearsNote}</p>
          </div>
        </div>
      </InternalHero>

      <section
        id="story"
        className="scroll-mt-24 bg-white py-20 sm:py-28"
      >
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow={t.storyEyebrow} title={t.storyTitle} />
            <div className="mt-8 border-s-2 border-gold-600 bg-sand px-6 py-5">
              <div className="flex items-baseline gap-4">
                <span className="num text-5xl font-semibold leading-none text-ink-900">
                  05
                </span>
                <span className="meta text-gold-800">{t.yearsNote}</span>
              </div>
              <p className="mt-2.5 text-sm font-semibold leading-6 text-slate">
                {t.yearsLabel}
              </p>
            </div>
          </Reveal>

          <Reveal className="space-y-6 text-base leading-8 text-ink-900 lg:col-span-7 lg:pt-8">
            {t.story.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'text-lg font-medium leading-9 text-ink-900'
                    : 'text-slate'
                }
              >
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

         <WhyChooseMada lang={locale} />


      <section
        id="how-we-work"
        className="scroll-mt-24 bg-sand py-20 sm:py-28"
      >
        <div className="shell">
          <SectionHeading eyebrow={t.modelEyebrow} title={t.modelTitle} />

          <Reveal
            mode="stagger"
            className="mt-12 divide-y divide-line border-y border-line"
          >
            {t.model.map((item, i) => {
              const Icon = MODEL_ICONS[i];
              return (
                <article
                  key={item.title}
                  className="grid gap-4 py-8 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  <div className="flex items-center gap-3.5 lg:col-span-2">
                    <span className="num text-sm font-semibold text-gold-800">
                      0{i + 1}
                    </span>
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-paper text-lagoon-800 ring-1 ring-line">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-ink-900 lg:col-span-4">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate sm:text-base lg:col-span-6">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

    </div>
  );
}
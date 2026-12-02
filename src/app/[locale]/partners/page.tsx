import type { Metadata } from 'next';
import { Suspense } from 'react';
import Image from 'next/image';
import {
  BedDouble,
  BusFront,
  CalendarClock,
  Headphones,
  MessageCircle,
  PlaneLanding,
  Send,
  Ticket,
  ClipboardList,
} from 'lucide-react';
import { PartnerForm } from '@/components/forms/PartnerForm';
import { InternalHero } from '@/components/ui/InternalHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { WaButton } from '@/components/ui/WaButton';
import { type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';

const OFFER_ICONS = [BedDouble, BusFront, PlaneLanding, Ticket, CalendarClock, Headphones];
const STEP_ICONS = [MessageCircle, ClipboardList, Send];

const copy = {
  ar: {
    metaTitle: 'تعاون معنا — للوكالات والشركات',
    metaDescription: 'لوكالات السفر ومنظمي الرحلات والشركات: ترتّب مدى لعملائكم الفنادق والتنقلات والجولات في ماليزيا وجنوب شرق آسيا، مع دعم بالعربية على مدار الساعة.',
    eyebrow: 'تعاون معنا',
    title: 'لنعمل معاً',
    accent: 'من أجل مسافريك.',
    lede: 'إذا كنت تدير وكالة سفر أو تنظّم رحلات لعملائك أو لفريق عملك، نرتّب لك الإقامة والتنقلات والجولات في ماليزيا وجنوب شرق آسيا.',
    action: 'اطلب عرضاً',
    whoEyebrow: 'لمن هذه الصفحة',
    whoTitle: 'نعمل مع من ينظّم الرحلات لغيره.',
    who: ['وكالات السفر', 'منظمو الرحلات', 'شركات السياحة', 'الشركات التي تنظّم رحلات لموظفيها أو مجموعاتها'],
    countries: 'نتعاون مع وكالات وشركات في مصر والسعودية وعُمان والأردن وفلسطين والجزائر والمغرب.',
    offerEyebrow: 'ماذا نرتّب لعملائكم',
    offerTitle: 'كل تفاصيل الرحلة، من فريق واحد.',
    offer: [
      { title: 'حجوزات الفنادق', body: 'تعاقدات مباشرة مع الفنادق وأسعار تنافسية.' },
      { title: 'التنقلات', body: 'سيارات حتى 7 ركاب، وVIP حتى 10، وفانات حتى 14، وحافلات حتى 44 راكباً.' },
      { title: 'الاستقبال من المطار', body: 'استقبال بلافتة باسم المسافر وتوصيل يوم المغادرة.' },
      { title: 'الجولات والتذاكر', body: 'جولات يومية وتذاكر الأماكن السياحية، مع تخفيضات على أماكن مختارة.' },
      { title: 'برامج كاملة خلال 24 ساعة', body: 'أرسل لنا تفاصيل المجموعة ونجهّز البرنامج خلال 24 ساعة.' },
      { title: 'دعم بالعربية', body: 'دعم على مدار 24 ساعة، وسائقون يتحدثون العربية في ماليزيا وبالي.' },
    ],
    stepsEyebrow: 'كيف نبدأ',
    stepsTitle: 'ثلاث خطوات بسيطة.',
    steps: [
      { title: 'أخبرنا بما تحتاجه', body: 'راسلنا عبر واتساب أو املأ النموذج بالوجهة والتواريخ وعدد المسافرين.' },
      { title: 'نرسل لك العرض', body: 'نجهّز البرنامج والأسعار ونرسلها لك لتراجعها مع عملائك.' },
      { title: 'ننفّذ الرحلة', body: 'نتولى التنفيذ على أرض الواقع ونبقيك على اطلاع في كل خطوة.' },
    ],
    formEyebrow: 'طلب تعاون',
    formTitle: 'أرسل لنا تفاصيل طلبك',
    formLede: 'يصل طلبك إلى فريق الشركاء عبر واتساب، ونرد عليك في أقرب وقت.',
    waTitle: 'تفضّل المحادثة مباشرة؟',
    waBody: 'تواصل مع فريق الشركاء عبر واتساب.',
    wa: 'تواصل مع فريق الشركاء',
    waHeading: 'مرحباً مدى، أرغب بالتعاون معكم كوكالة / شركة.',
  },
  en: {
    metaTitle: 'Partner with us — for agencies and companies',
    metaDescription: 'For travel agencies, tour organisers and companies: MADA arranges hotels, transport and tours for your clients in Malaysia and Southeast Asia, with 24/7 Arabic-speaking support.',
    eyebrow: 'PARTNER WITH US',
    title: 'Let’s work together',
    accent: 'for your travellers.',
    lede: 'If you run a travel agency, or organise trips for your clients or your team, we can arrange stays, transport and tours in Malaysia and across Southeast Asia.',
    action: 'Ask for a proposal',
    whoEyebrow: 'WHO THIS IS FOR',
    whoTitle: 'We work with people who organise trips for others.',
    who: ['Travel agencies', 'Tour organisers', 'Tourism companies', 'Companies organising trips for staff or groups'],
    countries: 'We already work with agencies and companies in Egypt, Saudi Arabia, Oman, Jordan, Palestine, Algeria and Morocco.',
    offerEyebrow: 'WHAT WE ARRANGE FOR YOUR CLIENTS',
    offerTitle: 'Every part of the trip, from one team.',
    offer: [
      { title: 'Hotel bookings', body: 'Direct hotel contracts and competitive rates.' },
      { title: 'Transport', body: 'Cars for up to 7 passengers, VIP vehicles up to 10, vans up to 14 and buses up to 44.' },
      { title: 'Airport welcome', body: 'A name-sign welcome on arrival and a transfer on departure day.' },
      { title: 'Tours & tickets', body: 'Day tours and attraction tickets, with discounts on selected attractions.' },
      { title: 'Complete programs in 24 hours', body: 'Send us the group details and we prepare the program within 24 hours.' },
      { title: 'Support in Arabic', body: '24/7 support, and Arabic-speaking drivers in Malaysia and Bali.' },
    ],
    stepsEyebrow: 'HOW WE START',
    stepsTitle: 'Three simple steps.',
    steps: [
      { title: 'Tell us what you need', body: 'Message us on WhatsApp or fill in the form with the destination, dates and number of travellers.' },
      { title: 'We send you a proposal', body: 'We prepare the program and prices for you to review with your clients.' },
      { title: 'We run the trip', body: 'We handle everything on the ground and keep you updated at every step.' },
    ],
    formEyebrow: 'PARTNERSHIP REQUEST',
    formTitle: 'Send us your request',
    formLede: 'Your request reaches our partner desk on WhatsApp, and we will get back to you soon.',
    waTitle: 'Prefer to chat directly?',
    waBody: 'Talk to our partner desk on WhatsApp.',
    wa: 'Talk to the partner desk',
    waHeading: 'Hello MADA, I’d like to work with you as an agency / company.',
  },
  fr: {
    metaTitle: 'Devenir partenaire — agences et entreprises',
    metaDescription: 'Pour les agences de voyages, organisateurs et entreprises : MADA organise hôtels, transports et excursions pour vos clients en Malaisie et en Asie du Sud-Est, avec une assistance en arabe 24h/24.',
    eyebrow: 'DEVENIR PARTENAIRE',
    title: 'Travaillons ensemble',
    accent: 'pour vos voyageurs.',
    lede: 'Vous dirigez une agence de voyages, ou organisez des voyages pour vos clients ou votre équipe ? Nous organisons l’hébergement, les transports et les excursions en Malaisie et en Asie du Sud-Est.',
    action: 'Demander une proposition',
    whoEyebrow: 'POUR QUI ?',
    whoTitle: 'Nous travaillons avec ceux qui organisent des voyages pour les autres.',
    who: ['Agences de voyages', 'Organisateurs de voyages', 'Entreprises de tourisme', 'Entreprises qui organisent des voyages pour leurs équipes ou groupes'],
    countries: 'Nous travaillons déjà avec des agences et entreprises en Égypte, en Arabie saoudite, à Oman, en Jordanie, en Palestine, en Algérie et au Maroc.',
    offerEyebrow: 'CE QUE NOUS ORGANISONS POUR VOS CLIENTS',
    offerTitle: 'Tout le voyage, avec une seule équipe.',
    offer: [
      { title: 'Réservations d’hôtels', body: 'Des contrats directs avec les hôtels et des tarifs compétitifs.' },
      { title: 'Transports', body: 'Voitures jusqu’à 7 passagers, véhicules VIP jusqu’à 10, vans jusqu’à 14 et bus jusqu’à 44.' },
      { title: 'Accueil à l’aéroport', body: 'Un accueil avec pancarte à l’arrivée et un transfert le jour du départ.' },
      { title: 'Excursions et billets', body: 'Des excursions et des billets d’entrée, avec des réductions sur une sélection de sites.' },
      { title: 'Programmes complets en 24 heures', body: 'Envoyez-nous les informations du groupe : le programme est prêt sous 24 heures.' },
      { title: 'Assistance en arabe', body: 'Une assistance 24h/24 et des chauffeurs arabophones en Malaisie et à Bali.' },
    ],
    stepsEyebrow: 'COMMENT COMMENCER',
    stepsTitle: 'Trois étapes simples.',
    steps: [
      { title: 'Dites-nous ce qu’il vous faut', body: 'Écrivez-nous sur WhatsApp ou remplissez le formulaire avec la destination, les dates et le nombre de voyageurs.' },
      { title: 'Nous vous envoyons une proposition', body: 'Nous préparons le programme et les prix, à revoir avec vos clients.' },
      { title: 'Nous organisons le voyage', body: 'Nous gérons tout sur place et vous tenons informé à chaque étape.' },
    ],
    formEyebrow: 'DEMANDE DE PARTENARIAT',
    formTitle: 'Envoyez-nous votre demande',
    formLede: 'Votre demande arrive à notre service partenaires sur WhatsApp ; nous vous répondons rapidement.',
    waTitle: 'Vous préférez discuter directement ?',
    waBody: 'Écrivez à notre service partenaires sur WhatsApp.',
    wa: 'Écrire au service partenaires',
    waHeading: 'Bonjour MADA, j’aimerais travailler avec vous en tant qu’agence / entreprise.',
  },
} satisfies Record<Locale, {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  accent: string;
  lede: string;
  action: string;
  whoEyebrow: string;
  whoTitle: string;
  who: string[];
  countries: string;
  offerEyebrow: string;
  offerTitle: string;
  offer: { title: string; body: string }[];
  stepsEyebrow: string;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  formEyebrow: string;
  formTitle: string;
  formLede: string;
  waTitle: string;
  waBody: string;
  wa: string;
  waHeading: string;
}>;

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = copy[locale];
  return pageMeta(locale, '/partners', t.metaTitle, t.metaDescription, 'my-petronas');
}

export default async function PartnersPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = copy[locale];

  return (
    <div className="bg-white text-mada-navy">
      <InternalHero
        locale={locale}
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent}
        lede={t.lede}
        image="/photos/partnership-hero1.webp"
        objectPosition="20% 50%"
        action={{ href: '#partner-form', label: t.action }}
      />

      {/* Who it is for: a statement and the audiences as an editorial list */}
      <section className="py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={t.whoEyebrow} title={t.whoTitle} />
            <blockquote className="mt-10 border-s-2 border-gold-500 ps-5 text-[0.95rem] leading-8 text-slate">{t.countries}</blockquote>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {t.who.map((w, i) => (
              <li key={w} className="partner-who group flex items-baseline gap-6 border-b border-line py-6 first:border-t">
                <span className="num shrink-0 text-sm font-semibold text-gold-700">{String(i + 1).padStart(2, '0')}</span>
                <span className="partner-who-label">{w}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we arrange: clean 3x2 editorial cards on warm sand */}
      <section className="border-y border-line bg-sand py-20 text-mada-navy sm:py-28">
        <div className="shell">
          <div className="max-w-2xl">
            <SectionHeading eyebrow={t.offerEyebrow} title={t.offerTitle} />
          </div>

          <Reveal mode="stagger" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.offer.map((o, i) => {
              const Icon = OFFER_ICONS[i];
              return (
                <article
                  key={o.title}
                  className="group flex flex-col justify-between rounded-3xl border border-card-line bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-lagoon-600/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="grid size-12 place-items-center rounded-2xl bg-lagoon-50 text-lagoon-800 transition-colors duration-300 group-hover:bg-steel group-hover:text-white">
                        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="num text-xs font-semibold text-gold-deep">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold leading-snug text-mada-navy">
                      {o.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate">
                      {o.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* How to start: three stops on one flowing route */}
      <section className="overflow-hidden py-20 sm:py-28">
        <div className="shell">
          <SectionHeading eyebrow={t.stepsEyebrow} title={t.stepsTitle} />
          <div className="relative mt-16">
            <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-6 hidden h-24 w-full md:block rtl:-scale-x-100">
              <path d="M0 70 C 150 20, 300 20, 420 60 S 700 110, 820 60 S 1060 10, 1200 50" fill="none" stroke="var(--color-gold-500)" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol className="relative grid gap-14 md:grid-cols-3 md:gap-10">
              {t.steps.map((st, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <li key={st.title} className={i === 1 ? 'md:pt-16' : undefined}>
                    <div className="flex items-end gap-4">
                      <span aria-hidden="true" className="guide-index-num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="mb-2 grid size-11 place-items-center rounded-full bg-paper text-lagoon-800 ring-1 ring-line">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold">{st.title}</h3>
                    <p className="mt-3 max-w-xs text-sm leading-7 text-slate">{st.body}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="partner-form" className="scroll-mt-24 pb-24">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="rounded-[2rem] border border-card-line bg-card p-7 text-mada-navy sm:p-10 lg:col-span-8">
            <SectionHeading eyebrow={t.formEyebrow} title={t.formTitle} lede={t.formLede} />
            <div className="mt-10">
              <Suspense fallback={null}>
                <PartnerForm locale={locale} />
              </Suspense>
            </div>
          </div>
          <aside className="relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[2rem] p-7 text-white sm:p-10 lg:col-span-4">
            <Image src="/photos/mada-partnership.webp" alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" quality={66} className="-z-10 object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950/95 via-ink-900/70 to-ink-900/20" />
            <p className="meta flex items-center gap-3 text-gold-300">
              <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
              WhatsApp
            </p>
            <h2 className="mt-5 text-2xl font-semibold leading-snug">{t.waTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-white/75">{t.waBody}</p>
            <WaButton locale={locale} route="b2b" heading={t.waHeading} className="closing-wa mt-8 h-13 w-full rounded-full text-sm">
              {t.wa}
            </WaButton>
          </aside>
        </div>
      </section>
    </div>
  );
}
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Clock, Mail, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { InternalHero } from '@/components/ui/InternalHero';
import { waLink } from '@/lib/whatsapp';
import { WaButton } from '@/components/ui/WaButton';
import { siteConfig } from '@/lib/content/site';
import { tr, type Locale } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
import { ui } from '@/lib/ui';

const salesPhones = [
  '+60 11-7079 1304',
  '+60 18-226 1176',
  '+60 18-252 1176',
  '+60 11-6922 2247',
  '+60 18-260 1176',
];

const salesNumbers = [
  '601170791304',
  '60182261176',
  '60182521176',
  '601169222247',
  '60182601176',
];

const copy = {
  ar: {
    metaTitle: 'تواصل معنا',
    metaDescription: 'تواصل مع مدى للسياحة والسفر عبر واتساب أو الهاتف أو البريد الإلكتروني. رد فوري على أسئلة الباقات والأسعار، وبرامج مخصصة خلال 24 ساعة.',
    eyebrow: 'تواصل معنا',
    title: 'نحن على بُعد',
    accent: 'رسالة واحـــدة.',
    lede: 'واتساب هو أسرع طريق للوصول إلينا. اختر القسم المناسب، أو أرسل تفاصيل رحلتك وسيتواصل معك فريق مدى.',
    cta: 'خيارات التواصل',
    desks: 'تواصل مباشر عبر واتساب',
    desksHint: 'كل أرقام المبيعات تخدم جميع الوجهات',
    details: 'بيانات التواصل',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    whatsapp: 'واتساب',
    hours: 'الدعم',
    hoursValue: 'دعم بالعربية على مدار 24 ساعة',
    social: 'تابعنا',
    formEyebrow: 'رسالة مباشرة',
    formTitle: 'أرسل استفسارك أو تفاصيل رحلتك',
    formSubtitle: 'شاركنا وجهتك ومدة الرحلة وعدد المسافرين، ونرتّب لك الأنسب.',
  },
  en: {
    metaTitle: 'Contact us',
    metaDescription: 'Contact MADA Travel on WhatsApp, by phone or by email. Immediate replies about packages and prices, and custom programs within 24 hours.',
    eyebrow: 'CONTACT MADA',
    title: 'We are one',
    accent: 'message away.',
    lede: 'WhatsApp is the fastest way to reach us. Choose the right desk, or send your trip details and our team will get back to you.',
    cta: 'Contact options',
    desks: 'Talk to us on WhatsApp',
    desksHint: 'All sales numbers cover every destination',
    details: 'Contact details',
    phone: 'Phone',
    email: 'Email',
    whatsapp: 'WhatsApp',
    hours: 'Support',
    hoursValue: '24/7 support in Arabic',
    social: 'Follow us',
    formEyebrow: 'DIRECT MESSAGE',
    formTitle: 'Send us your question or trip details',
    formSubtitle: 'Tell us your destination, dates and number of travellers, and we will suggest the best options.',
  },
  fr: {
    metaTitle: 'Contact',
    metaDescription: 'Contactez MADA Travel sur WhatsApp, par téléphone ou par e-mail. Réponse immédiate sur les circuits et les prix, et programmes sur mesure en 24 heures.',
    eyebrow: 'CONTACTER MADA',
    title: 'Nous sommes à',
    accent: 'un message de vous.',
    lede: 'WhatsApp est le moyen le plus rapide de nous joindre. Choisissez le bon service, ou envoyez-nous les détails de votre voyage : notre équipe vous répondra.',
    cta: 'Nous contacter',
    desks: 'Écrivez-nous sur WhatsApp',
    desksHint: 'Tous les numéros de vente couvrent toutes les destinations',
    details: 'Coordonnées',
    phone: 'Téléphone',
    email: 'E-mail',
    whatsapp: 'WhatsApp',
    hours: 'Assistance',
    hoursValue: 'Assistance en arabe 24h/24',
    social: 'Suivez-nous',
    formEyebrow: 'MESSAGE DIRECT',
    formTitle: 'Envoyez-nous votre question ou votre projet',
    formSubtitle: 'Indiquez votre destination, vos dates et le nombre de voyageurs : nous vous proposerons les meilleures options.',
  },
} satisfies Record<Locale, {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  accent: string;
  lede: string;
  cta: string;
  desks: string;
  desksHint: string;
  details: string;
  phone: string;
  email: string;
  whatsapp: string;
  hours: string;
  hoursValue: string;
  social: string;
  formEyebrow: string;
  formTitle: string;
  formSubtitle: string;
}>;

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = copy[locale];
  return pageMeta(locale, '/contact', t.metaTitle, t.metaDescription, 'sg-river');
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = copy[locale];
  const phone = siteConfig.phone.value;
  const greetingText = tr(ui.wa.greeting, locale);

  // Only confirmed channels are listed. No partner email and no office address until they are confirmed.
  const details = [
    { key: 'whatsapp', label: t.whatsapp, value: t.desks, href: waLink('sales', greetingText), icon: MessageCircle, ltr: true, external: true },
    !siteConfig.phone.pending && { key: 'phone', label: t.phone, value: phone, href: `tel:${phone.replace(/\s+/g, '')}`, icon: Phone, ltr: true, external: false },
    !siteConfig.email.pending && { key: 'email', label: t.email, value: siteConfig.email.value, href: `mailto:${siteConfig.email.value}`, icon: Mail, ltr: true, external: false },
    { key: 'hours', label: t.hours, value: t.hoursValue, href: null, icon: Clock, ltr: false, external: false },
  ].filter(Boolean) as { key: string; label: string; value: string; href: string | null; icon: typeof Phone; ltr: boolean; external: boolean }[];

  const socials = siteConfig.social.filter((s) => !s.pending && s.url);

  return (
    <div className="bg-mist text-mada-navy">
      <InternalHero
        locale={locale}
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent}
        lede={t.lede}
        image="/hero/mada-contact-hero-clean.webp"
        imageAlt=""
        curve="mist"
        objectPosition="50% 50%"
        mirror={locale !== 'ar'}
        action={{ href: '#contact-content', label: t.cta }}
      />

      <section id="contact-content" className="scroll-mt-24 py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-8 lg:col-span-6">
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <div className="border-b border-line pb-5">
                <h2 id="sales" className="meta scroll-mt-32 text-cyan-deep">{t.desks}</h2>
                <p className="mt-1 text-sm text-slate">{t.desksHint}</p>
              </div>
              <ul className="mt-5 divide-y divide-line">
                {salesPhones.map((salesPhone, index) => (
                  <li key={salesPhone}>
                    <a
                      href={`https://wa.me/${salesNumbers[index]}?text=${encodeURIComponent(greetingText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-14 items-center justify-between gap-2 font-semibold text-mada-navy hover:text-cyan-deep"
                    >
                      <bdi dir="ltr">{salesPhone}</bdi>
                      <span className="text-sm text-cyan-deep">{tr(ui.wa.short, locale)}</span>
                    </a>
                  </li>
                ))}
           
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3 border-b border-line pb-4">
                <span aria-hidden="true" className="h-[2px] w-7 bg-mada-gold" />
                <h2 className="meta text-mada-navy">{t.details}</h2>
              </div>
              <dl className="mt-4 divide-y divide-line">
                {details.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.key} className="flex flex-col justify-between gap-2 py-4 first:pt-2 last:pb-1 sm:flex-row sm:items-center sm:gap-6">
                      <dt className="flex items-center gap-2.5 text-sm font-medium text-slate">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-mist text-cyan-deep">
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        {row.label}
                      </dt>
                      <dd className="text-sm font-semibold text-mada-navy sm:text-end">
                        {row.href ? (
                          <a
                            href={row.href}
                            dir={row.ltr ? 'ltr' : undefined}
                            {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="transition-colors hover:text-cyan-deep"
                          >
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  );
                })}
                {socials.length > 0 && (
                  <div className="flex flex-col justify-between gap-2 py-4 last:pb-1 sm:flex-row sm:items-center sm:gap-6">
                    <dt className="text-sm font-medium text-slate">{t.social}</dt>
                    <dd className="flex gap-4 text-sm font-semibold">
                      {socials.map((s) => (
                        <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-cyan-deep">
                          {s.label}
                        </a>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 sm:p-9 lg:col-span-6">
            <div className="border-b border-line pb-5">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-7 bg-mada-gold" />
                <span className="meta text-cyan-deep">{t.formEyebrow}</span>
              </div>
              <h2 className="mt-3 text-2xl font-bold text-mada-navy sm:text-3xl">{t.formTitle}</h2>
              <p className="mt-1.5 text-sm leading-7 text-slate">{t.formSubtitle}</p>
            </div>
            <div className="mt-7">
              <Suspense fallback={null}>
                <ContactForm locale={locale} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
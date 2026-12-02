import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { ClosingScene } from '@/components/layout/ClosingScene';
import { WaIcon } from '@/components/layout/WhatsAppDock';
import { destinations } from '@/lib/content/destinations';
import { siteConfig } from '@/lib/content/site';
import { localeHref, tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { Mail, Phone } from 'lucide-react';

/** TikTok brand glyph (lucide has no brand icons). */
const TikTokIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.35-2.49V9.66a5.69 5.69 0 0 0-.75-.05A5.73 5.73 0 0 0 4.13 15.3a5.73 5.73 0 0 0 5.73 5.73 5.73 5.73 0 0 0 5.73-5.73V9.01a7.35 7.35 0 0 0 4.29 1.38V7.3a4.29 4.29 0 0 1-3.28-1.48Z" />
  </svg>
);

/** Facebook brand glyph. */
const FacebookIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.53-1.5H16.7V4.62A20.4 20.4 0 0 0 14.3 4.5c-2.38 0-4.01 1.45-4.01 4.12v2.28H7.6V14h2.69v8h3.21Z" />
  </svg>
);

/** Instagram brand glyph. */
const InstagramIcon = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const socialIcons: Record<string, (p: { className?: string }) => React.ReactElement> = {
  tiktok: TikTokIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

export function Footer({ locale }: { locale: Locale }) {
  const L = (p: string) => localeHref(locale, p);
  const whatsapp = siteConfig.whatsapp[0];
  const year = new Date().getFullYear();
  const isArabic = locale === 'ar';

  const quickLinks = [
    { href: '/plan', label: ui.nav.plan },
    { href: '/about', label: ui.nav.about },
    { href: '/services', label: ui.nav.services },
    { href: '/partners', label: ui.nav.partners },
    { href: '/guides', label: ui.nav.guides },
    { href: '/contact', label: ui.nav.contact },
  ];

  const quickLinksHeading: Record<Locale, string> = {
    ar: 'روابط سريعة',
    en: 'Quick Links',
    fr: 'Liens rapides',
  };

  const contactLabel = {
    phone: { ar: 'الهاتف', en: 'Phone', fr: 'Téléphone' }[locale],
    whatsapp: { ar: 'واتساب', en: 'WhatsApp', fr: 'WhatsApp' }[locale],
    email: { ar: 'البريد الإلكتروني', en: 'Email', fr: 'E-mail' }[locale],
    social: { ar: 'تابعنا', en: 'Follow us', fr: 'Suivez-nous' }[locale],
    on: { ar: 'على', en: 'on', fr: 'sur' }[locale],
  };

  return (
    <>
      <ClosingScene locale={locale} />
      <footer
        dir={isArabic ? 'rtl' : 'ltr'}
        lang={locale}
        className="relative overflow-hidden bg-ink-900 text-white"
      >
        <div className="shell pb-24 pt-16 sm:pt-20 md:pb-14">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-4">
              <Logo locale={locale} tone="dark" className="h-11 w-auto sm:h-12 md:h-16" />

              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/75 sm:text-base">
                {tr(ui.footer.statement, locale)}
              </p>

              <div className="mt-6 space-y-1.5 text-xs sm:text-sm">
                <p className="font-medium text-lagoon-400">
                  {tr(ui.response.immediate, locale)}
                </p>
                <p className="font-medium text-gold-500">
                  {tr(ui.response.custom24, locale)}
                </p>
              </div>
            </div>

            {/* Destinations Column */}
            <nav
              aria-label={tr(ui.footer.explore, locale)}
              className="lg:col-span-2"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                {tr(ui.nav.destinations, locale)}
              </p>

              <ul className="mt-4 space-y-2.5">
                {destinations.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={L(`/destinations/${d.slug}`)}
                      className="inline-block py-0.5 text-sm text-white/80 transition-colors hover:text-lagoon-400"
                    >
                      {tr(d.name, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Quick Links Column */}
            <nav
              aria-label={quickLinksHeading[locale]}
              className="lg:col-span-2"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                {quickLinksHeading[locale]}
              </p>

              <ul className="mt-4 space-y-2.5">
                {quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={L(item.href)}
                      className="inline-block py-0.5 text-sm text-white/80 transition-colors hover:text-lagoon-400"
                    >
                      {tr(item.label, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact Column */}
            <div className="sm:col-span-2 lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                {tr(ui.footer.contact, locale)}
              </p>

              <ul className="mt-4 space-y-4">
                {/* Phone */}
                <li>
                  <span className="mb-1 block text-xs text-white/70">
                    {contactLabel.phone}
                  </span>

                  <a
                    href={`tel:${siteConfig.phone.value}`}
                    className="inline-flex items-center gap-2.5 text-sm text-white/85 transition-colors hover:text-lagoon-400"
                  >
                    <Phone size={15} className="shrink-0 text-lagoon-400" />
                    <bdi dir="ltr" className="inline-block">
                      {siteConfig.phone.value}
                    </bdi>
                  </a>
                </li>

                {/* WhatsApp */}
                <li>
                  <span className="mb-1 block text-xs text-white/70">
                    {contactLabel.whatsapp}
                  </span>

                  <a
                    href={`https://wa.me/${whatsapp.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-sm text-white/85 transition-colors hover:text-lagoon-400"
                  >
                    <WaIcon className="size-4 shrink-0 text-lagoon-400" />
                    <bdi dir="ltr" className="inline-block">
                      +{whatsapp.number}
                    </bdi>
                  </a>
                </li>

                {/* Email */}
                <li>
                  <span className="mb-1 block text-xs text-white/70">
                    {contactLabel.email}
                  </span>

                  <a
                    href={`mailto:${siteConfig.email.value}`}
                    className="inline-flex items-center gap-2.5 break-all text-sm text-white/85 transition-colors hover:text-lagoon-400"
                  >
                    <Mail size={15} className="shrink-0 text-lagoon-400" />
                    <span>{siteConfig.email.value}</span>
                  </a>
                </li>

                {/* Social */}
                <li className="pt-1">
                  <span className="mb-2 block text-xs text-white/70">
                    {contactLabel.social}
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {siteConfig.social
                      .filter((s) => !s.pending)
                      .map((s) => {
                        const Icon = socialIcons[s.id];
                        return (
                          <a
                            key={s.id}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Mada Travel Service ${contactLabel.on} ${s.label}`}
                            className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:bg-lagoon-400 hover:text-ink-900"
                          >
                            {Icon && <Icon className="size-3.5" />}
                            <span>{s.label}</span>
                          </a>
                        );
                      })}
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-14 flex flex-col justify-between gap-3 pt-6 text-xs text-white/50 sm:text-sm md:flex-row md:items-center md:pe-56">
            <p>
              © <span className="num">{year}</span>{' '}
              {tr(siteConfig.name, locale)} — {tr(ui.footer.rights, locale)}
            </p>
          </div>
        </div>

        {/* Subtle Watermark Word */}
        <div
          aria-hidden
          data-watermark={isArabic ? 'مدى' : 'MADA'}
          className="pointer-events-none absolute inset-x-0 -bottom-[0.3em] select-none text-center text-[24vw] font-bold leading-none text-white/[0.03] after:content-[attr(data-watermark)]"
        />
      </footer>
    </>
  );
}
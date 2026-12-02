'use client';

import { useState } from 'react';
import { destinations } from '@/lib/content/destinations';
import { tr, type Locale } from '@/lib/i18n';
import { Field, fieldProps } from './Field';
import { SentNotice } from './SentNotice';
import { isEmail, isPhone, msg, useWaForm, type Errors } from './useWaForm';

/** B2B partnership / rate request → the B2B WhatsApp desk. */
export function PartnerForm({ locale }: { locale: Locale }) {
  const T = (ar: string, en: string, fr: string) =>
    locale === 'ar' ? ar : locale === 'fr' ? (fr ?? en) : en;
  const { errors, sentLink, submit, reset } = useWaForm(locale, 'b2b');
  const [v, setV] = useState({
    company: '',
    country: '',
    type: '',
    contact: '',
    role: '',
    phone: '',
    email: '',
    volume: '',
    message: '',
  });
  const [dests, setDests] = useState<string[]>(['malaysia']);
  const [needs, setNeeds] = useState<string[]>([]);
  const on =
    (k: keyof typeof v) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setV((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (list: string[], set: (x: string[]) => void, val: string) =>
    set(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);

  const types = [
    T('وكالة سفر', 'Travel agency', 'Agence de voyages'),
    T('منظم رحلات', 'Tour operator', 'Tour-opérateur'),
    T('شركة سياحة', 'Tourism company', 'Entreprise de tourisme'),
    T('شريك أعمال', 'Business partner', 'Partenaire professionnel'),
  ];
  const services = [
    T('عقود وأسعار الفنادق', 'Hotel contracting & rates', 'Contrats et tarifs hôteliers'),
    T('النقل والاستقبال', 'Transport & transfers', 'Transports et transferts'),
    T('سيارات وفانات VIP', 'VIP cars & vans', 'Voitures et vans VIP'),
    T('حافلات المجموعات', 'Group buses', 'Bus pour groupes'),
    T('جولات وتذاكر', 'Tours & tickets', 'Excursions et billets'),
    T('برامج متكاملة', 'Complete programs', 'Programmes complets'),
  ];

  if (sentLink) {
    return (
      <SentNotice
        link={sentLink}
        locale={locale}
        expectation={T(
          'سيتواصل معك فريق الشركاء عبر واتساب.',
          'Our partner desk will reply on WhatsApp.',
          'Notre service partenaires vous répondra sur WhatsApp.',
        )}
        onReset={reset}
      />
    );
  }

  const chip = (on: boolean) =>
    `inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors ${
      on ? 'border-steel bg-steel text-white' : 'border-line bg-white hover:border-mada-cyan'
    }`;

  return (
    <form
      noValidate
      className="grid gap-6 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        submit(
          T(
            'طلب شراكة / أسعار للشركات',
            'Partnership / rate request',
            'Demande de partenariat / de tarifs',
          ),
          [
            [T('الشركة', 'Company', 'Entreprise'), v.company],
            [T('الدولة', 'Country', 'Pays'), v.country],
            [T('النوع', 'Type', 'Type'), v.type],
            [T('المسؤول', 'Contact', 'Contact'), `${v.contact}${v.role ? ` (${v.role})` : ''}`],
            [T('الهاتف', 'Phone', 'Téléphone'), v.phone],
            [T('البريد', 'Email', 'E-mail'), v.email],
            [
              T('الوجهات', 'Destinations', 'Destinations'),
              dests
                .map((s) =>
                  tr(
                    destinations.find((d) => d.slug === s)?.name ?? { ar: s, en: s, fr: s },
                    locale,
                  ),
                )
                .join('، '),
            ],
            [T('الخدمات', 'Services', 'Services'), needs.join('، ')],
            [T('الحجم المتوقع', 'Expected volume', 'Volume prévu'), v.volume],
            [T('الرسالة', 'Message', 'Message'), v.message],
          ],
          () => {
            const e: Errors = {};
            if (!v.company.trim()) e.p_company = tr(msg.required, locale);
            if (!v.country.trim()) e.p_country = tr(msg.required, locale);
            if (!v.contact.trim()) e.p_contact = tr(msg.required, locale);
            if (!isPhone(v.phone)) e.p_phone = tr(msg.phone, locale);
            if (!v.email.trim() || !isEmail(v.email)) {
              e.p_email = v.email.trim() ? tr(msg.email, locale) : tr(msg.required, locale);
            }
            return e;
          },
        );
      }}
    >
      <Field name="p_company" label={T('اسم الشركة', 'Company name', 'Nom de l’entreprise')} error={errors.p_company} locale={locale}>
        <input {...fieldProps('p_company', errors.p_company)} value={v.company} onChange={on('company')} autoComplete="organization" />
      </Field>
      <Field name="p_country" label={T('الدولة', 'Country', 'Pays')} error={errors.p_country} locale={locale}>
        <input {...fieldProps('p_country', errors.p_country)} value={v.country} onChange={on('country')} autoComplete="country-name" />
      </Field>
      <Field name="p_type" label={T('نوع النشاط', 'Business type', 'Type d’activité')} optional locale={locale}>
        <select {...fieldProps('p_type')} value={v.type} onChange={on('type')}>
          <option value="">—</option>
          {types.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </Field>
      <Field name="p_volume" label={T('الحجم المتوقع (مثلاً: مجموعات شهرياً)', 'Expected volume (e.g. groups per month)', 'Volume prévu (par ex. groupes par mois)')} optional locale={locale}>
        <input {...fieldProps('p_volume')} value={v.volume} onChange={on('volume')} />
      </Field>
      <Field name="p_contact" label={T('اسم المسؤول', 'Contact person', 'Personne à contacter')} error={errors.p_contact} locale={locale}>
        <input {...fieldProps('p_contact', errors.p_contact)} value={v.contact} onChange={on('contact')} autoComplete="name" />
      </Field>
      <Field name="p_role" label={T('المسمى الوظيفي', 'Role', 'Fonction')} optional locale={locale}>
        <input {...fieldProps('p_role')} value={v.role} onChange={on('role')} autoComplete="organization-title" />
      </Field>
      <Field name="p_phone" label={T('رقم واتساب', 'WhatsApp number', 'Numéro WhatsApp')} error={errors.p_phone} locale={locale}>
        <input {...fieldProps('p_phone', errors.p_phone)} value={v.phone} onChange={on('phone')} type="tel" dir="ltr" autoComplete="tel" />
      </Field>
      <Field name="p_email" label={T('البريد الإلكتروني للعمل', 'Work email', 'E-mail professionnel')} error={errors.p_email} locale={locale}>
        <input {...fieldProps('p_email', errors.p_email)} value={v.email} onChange={on('email')} type="email" dir="ltr" autoComplete="email" />
      </Field>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium">{T('الوجهات المطلوبة', 'Destinations of interest', 'Destinations qui vous intéressent')}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {destinations.map((d) => (
            <button
              key={d.slug}
              type="button"
              aria-pressed={dests.includes(d.slug)}
              onClick={() => toggle(dests, setDests, d.slug)}
              className={chip(dests.includes(d.slug))}
            >
              {tr(d.name, locale)}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="sm:col-span-2">
        <legend className="text-sm font-medium">{T('الخدمات المطلوبة', 'Services needed', 'Services souhaités')}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {services.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={needs.includes(s)}
              onClick={() => toggle(needs, setNeeds, s)}
              className={chip(needs.includes(s))}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <Field name="p_message" label={T('تفاصيل إضافية', 'Additional details', 'Informations complémentaires')} optional locale={locale} className="sm:col-span-2">
        <textarea {...fieldProps('p_message')} value={v.message} onChange={on('message')} rows={3} />
      </Field>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex h-13 w-full items-center justify-center rounded-full bg-steel font-semibold text-white transition-colors hover:bg-steel-hover"
        >
          {T('أرسل طلب الشراكة عبر واتساب', 'Send partnership request on WhatsApp', 'Envoyer la demande de partenariat sur WhatsApp')}
        </button>
        <p className="mt-3 text-xs text-slate">
          {T(
            'يُرسَل الطلب من واتساب الخاص بك إلى مكتب الشركاء. لا يتم حفظ البيانات على الموقع.',
            'Sent from your WhatsApp to our partner desk. Nothing is stored on this website.',
            'Envoyé depuis votre WhatsApp à notre service partenaires. Rien n’est enregistré sur ce site.',
          )}
        </p>
      </div>
    </form>
  );
}
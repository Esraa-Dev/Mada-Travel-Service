'use client';

import { useState } from 'react';
import { tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { siteConfig } from '@/lib/content/site';
import { Field, fieldProps } from './Field';
import { SentNotice } from './SentNotice';
import { isEmail, isPhone, msg, useWaForm, type Errors } from './useWaForm';

export function ContactForm({ locale }: { locale: Locale }) {
  const T = (ar: string, en: string, fr: string) =>
    locale === 'ar' ? ar : locale === 'fr' ? (fr ?? en) : en;
  const { errors, sentLink, submit, reset } = useWaForm(locale);
  const [v, setV] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const on = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));
  const validate = (): Errors => {
    const e: Errors = {};
    if (!v.name.trim()) e.c_name = tr(msg.required, locale);
    if (!isPhone(v.phone)) e.c_phone = tr(msg.phone, locale);
    if (v.email.trim() && !isEmail(v.email)) e.c_email = tr(msg.email, locale);
    if (!v.message.trim()) e.c_message = tr(msg.required, locale);
    return e;
  };
  const fields: [string, string][] = [
    [T('الاسم', 'Name', 'Nom'), v.name],
    [T('الهاتف', 'Phone', 'Téléphone'), v.phone],
    [T('البريد', 'Email', 'E-mail'), v.email],
    [T('الموضوع', 'Subject', 'Objet'), v.subject],
    [T('الرسالة', 'Message', 'Message'), v.message],
  ];

  if (sentLink) {
    return (
      <SentNotice
        link={sentLink}
        locale={locale}
        expectation={tr(ui.response.immediate, locale)}
        onReset={reset}
      />
    );
  }

  return (
    <form
      noValidate
      className="grid gap-6 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        submit(
          T('رسالة من صفحة التواصل', 'Message from the contact page', 'Message depuis la page contact'),
          fields,
          validate,
        );
      }}
    >
      <Field name="c_name" label={T('الاسم', 'Name', 'Nom')} error={errors.c_name} locale={locale}>
        <input {...fieldProps('c_name', errors.c_name)} value={v.name} onChange={on('name')} autoComplete="name" />
      </Field>
      <Field name="c_phone" label={T('رقم واتساب', 'WhatsApp number', 'Numéro WhatsApp')} error={errors.c_phone} locale={locale}>
        <input {...fieldProps('c_phone', errors.c_phone)} value={v.phone} onChange={on('phone')} type="tel" dir="ltr" autoComplete="tel" />
      </Field>
      <Field name="c_email" label={T('البريد الإلكتروني', 'Email', 'E-mail')} optional error={errors.c_email} locale={locale}>
        <input {...fieldProps('c_email', errors.c_email)} value={v.email} onChange={on('email')} type="email" dir="ltr" autoComplete="email" />
      </Field>
      <Field name="c_subject" label={T('الموضوع', 'Subject', 'Objet')} optional locale={locale}>
        <input {...fieldProps('c_subject')} value={v.subject} onChange={on('subject')} />
      </Field>
      <Field name="c_message" label={T('رسالتك', 'Your message', 'Votre message')} error={errors.c_message} locale={locale} className="sm:col-span-2">
        <textarea {...fieldProps('c_message', errors.c_message)} value={v.message} onChange={on('message')} rows={4} />
      </Field>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="inline-flex h-13 items-center rounded-full bg-steel px-8 font-semibold text-white hover:bg-steel-hover">
          {tr(ui.common.send, locale)}
        </button>
        {!siteConfig.email.pending && (
          <a
            href={`mailto:${siteConfig.email.value}?subject=${encodeURIComponent(v.subject || 'MADA')}&body=${encodeURIComponent(fields.map(([k, x]) => `${k}: ${x}`).join('\n'))}`}
            onClick={(e) => {
              if (Object.keys(validate()).length) {
                e.preventDefault();
                submit('', [], validate);
              }
            }}
            className="font-semibold underline underline-offset-4"
          >
            {T('أو أرسل بالبريد الإلكتروني', 'Or send by email', 'Ou envoyer par e-mail')}
          </a>
        )}
      </div>
    </form>
  );
}
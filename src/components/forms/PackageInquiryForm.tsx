'use client';

import { useState } from 'react';
import { tr, type Locale } from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { Field, fieldProps } from './Field';
import { SentNotice } from './SentNotice';
import { isEmail, isPhone, msg, today, useWaForm, type Errors } from './useWaForm';

/**
 * Package booking/price request (fields mirror the competitor per-package form:
 * name, phone, arrival, departure, adults, children, email, nationality) → WhatsApp.
 */
export function PackageInquiryForm({
  locale,
  code,
  title,
}: {
  locale: Locale;
  code: string;
  title: string;
}) {
  const { errors, sentLink, submit, reset } = useWaForm(locale, 'sales');
  const [v, setV] = useState({
    name: '',
    phone: '',
    arrival: '',
    departure: '',
    adults: '2',
    children: '0',
    email: '',
    nationality: '',
    notes: '',
  });
  const on =
    (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setV((s) => ({ ...s, [k]: e.target.value }));
  const T = (ar: string, en: string, fr: string) =>
    locale === 'ar' ? ar : locale === 'fr' ? fr : en;

  if (sentLink)
    return (
      <SentNotice
        link={sentLink}
        locale={locale}
        expectation={tr(ui.response.immediate, locale)}
        onReset={reset}
      />
    );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit(
          T(
            `طلب سعر وحجز: ${title} (${code})`,
            `Price & booking request: ${title} (${code})`,
            `Demande de prix et de réservation : ${title} (${code})`,
          ),
          [
            [T('الاسم', 'Name', 'Nom'), v.name],
            [T('الهاتف', 'Phone', 'Téléphone'), v.phone],
            [T('الوصول', 'Arrival', 'Arrivée'), v.arrival],
            [T('المغادرة', 'Departure', 'Départ'), v.departure],
            [T('البالغون', 'Adults', 'Adultes'), v.adults],
            [T('الأطفال', 'Children', 'Enfants'), v.children],
            [T('البريد', 'Email', 'E-mail'), v.email],
            [T('الجنسية', 'Nationality', 'Nationalité'), v.nationality],
            [T('ملاحظات', 'Notes', 'Remarques'), v.notes],
          ],
          () => {
            const e: Errors = {};
            if (!v.name.trim()) e.name = tr(msg.required, locale);
            if (!isPhone(v.phone)) e.phone = tr(msg.phone, locale);
            if (!v.arrival) e.arrival = tr(msg.required, locale);
            else if (v.arrival < today()) e.arrival = tr(msg.past, locale);
            if (!v.departure) e.departure = tr(msg.required, locale);
            else if (v.arrival && v.departure <= v.arrival) e.departure = tr(msg.dates, locale);
            if (Number(v.adults) < 1) e.adults = tr(msg.min1, locale);
            if (!isEmail(v.email)) e.email = tr(msg.email, locale);
            return e;
          },
        );
      }}
      className="grid gap-x-6 gap-y-6 sm:grid-cols-2"
    >
      <Field
        name="name"
        label={T('الاسم الكامل', 'Full name', 'Nom complet')}
        error={errors.name}
        locale={locale}
        className="sm:col-span-2"
      >
        <input
          {...fieldProps('name', errors.name)}
          value={v.name}
          onChange={on('name')}
          autoComplete="name"
          required
        />
      </Field>
      <Field
        name="phone"
        label={T('رقم واتساب', 'WhatsApp number', 'Numéro WhatsApp')}
        error={errors.phone}
        locale={locale}
        className="sm:col-span-2"
      >
        <input
          {...fieldProps('phone', errors.phone)}
          value={v.phone}
          onChange={on('phone')}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          placeholder="+966 5x xxx xxxx"
          required
        />
      </Field>
      <Field
        name="arrival"
        label={T('تاريخ الوصول', 'Arrival', 'Arrivée')}
        error={errors.arrival}
        locale={locale}
      >
        <input
          {...fieldProps('arrival', errors.arrival)}
          value={v.arrival}
          onChange={on('arrival')}
          type="date"
          min={today()}
          required
        />
      </Field>
      <Field
        name="departure"
        label={T('تاريخ المغادرة', 'Departure', 'Départ')}
        error={errors.departure}
        locale={locale}
      >
        <input
          {...fieldProps('departure', errors.departure)}
          value={v.departure}
          onChange={on('departure')}
          type="date"
          min={v.arrival || today()}
          required
        />
      </Field>
      <Field
        name="adults"
        label={T('البالغون', 'Adults', 'Adultes')}
        error={errors.adults}
        locale={locale}
      >
        <input
          {...fieldProps('adults', errors.adults)}
          value={v.adults}
          onChange={on('adults')}
          type="number"
          min={1}
          max={50}
          inputMode="numeric"
        />
      </Field>
      <Field
        name="children"
        label={T('الأطفال', 'Children', 'Enfants')}
        locale={locale}
      >
        <input
          {...fieldProps('children')}
          value={v.children}
          onChange={on('children')}
          type="number"
          min={0}
          max={30}
          inputMode="numeric"
        />
      </Field>
      <Field
        name="email"
        label={T('البريد الإلكتروني', 'Email', 'E-mail')}
        optional
        error={errors.email}
        locale={locale}
      >
        <input
          {...fieldProps('email', errors.email)}
          value={v.email}
          onChange={on('email')}
          type="email"
          autoComplete="email"
          dir="ltr"
        />
      </Field>
      <Field
        name="nationality"
        label={T('الجنسية', 'Nationality', 'Nationalité')}
        optional
        locale={locale}
      >
        <input
          {...fieldProps('nationality')}
          value={v.nationality}
          onChange={on('nationality')}
          autoComplete="country-name"
        />
      </Field>
      <Field
        name="notes"
        label={T('ملاحظات', 'Notes', 'Remarques')}
        optional
        locale={locale}
        className="sm:col-span-2"
      >
        <textarea
          {...fieldProps('notes')}
          value={v.notes}
          onChange={on('notes')}
          rows={2}
        />
      </Field>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex h-13 w-full items-center justify-center gap-3 rounded-full bg-steel font-semibold text-white transition-colors hover:bg-steel-hover"
        >
          {T(
            'اطلب السعر والتوفر عبر واتساب',
            'Request price & availability on WhatsApp',
            'Demander le prix et les disponibilités sur WhatsApp',
          )}
        </button>
        <p className="mt-3 text-xs text-slate">{tr(ui.response.immediate, locale)}</p>
      </div>
    </form>
  );
}
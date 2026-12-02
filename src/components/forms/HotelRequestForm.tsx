'use client';

import { useState } from 'react';
import { destinations } from '@/lib/content/destinations';
import { tr, type Locale} from '@/lib/i18n';
import { ui } from '@/lib/ui';
import { Field, fieldProps } from './Field';
import { SentNotice } from './SentNotice';
import { isPhone, msg, today, useWaForm, type Errors } from './useWaForm';

/**
 * Hotel reservation request. Replaces the competitors' named hotel directory, which
 * MADA cannot publish (hotel-privacy rule): visitors describe the stay they want.
 */
export function HotelRequestForm({ locale }: { locale: Locale}){
  const T = (ar: string, en: string, fr: string) => (locale === 'ar' ? ar : locale === 'fr' ? fr : en);
  const { errors, sentLink, submit, reset } = useWaForm(locale, 'sales');
  const [v, setV] = useState({ name: '', phone: '', destination: 'malaysia', city: '', checkin: '', checkout: '', rooms: '1', guests: '2', category: '', meals: '' });
  const on = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((s) => ({ ...s, [k]: e.target.value }));
  const categories = [
    T('3 نجوم', '3-star', '3 étoiles'),
    T('4 نجوم', '4-star', '4 étoiles'),
    T('5 نجوم', '5-star', '5 étoiles'),
    T('شقق فندقية', 'Serviced apartment', 'Appartement avec services'),
    T('فيلا بمسبح خاص', 'Private-pool villa', 'Villa avec piscine privée'),
  ];
  const meals = [T('بدون وجبات', 'Room only', 'Chambre seule'), T('مع الإفطار', 'Breakfast', 'Petit-déjeuner'), T('نصف إقامة', 'Half board', 'Demi-pension')];

  if (sentLink) return <SentNotice link={sentLink} locale={locale} expectation={tr(ui.response.immediate, locale)} onReset={reset} tone="dark" />;

  return (
    <form
      noValidate
      className="grid gap-6 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const dest = destinations.find((d) => d.slug === v.destination)?.name && tr(destinations.find((d) => d.slug === v.destination)!.name, locale);
        submit(
          T('طلب حجز فندق', 'Hotel reservation request', 'Demande de réservation d’hôtel'),
          [
            [T('الاسم', 'Name', 'Nom'), v.name],
            [T('الهاتف', 'Phone', 'Téléphone'), v.phone],
            [T('الوجهة', 'Destination', 'Destination'), dest],
            [T('المدينة', 'City', 'Ville'), v.city],
            [T('الدخول', 'Check-in', 'Arrivée'), v.checkin],
            [T('الخروج', 'Check-out', 'Départ'), v.checkout],
            [T('الغرف', 'Rooms', 'Chambres'), v.rooms],
            [T('النزلاء', 'Guests', 'Voyageurs'), v.guests],
            [T('الفئة', 'Category', 'Catégorie'), v.category],
            [T('الوجبات', 'Meals', 'Repas'), v.meals],
          ],
          () => {
            const e: Errors = {};
            if (!v.name.trim()) e.h_name = tr(msg.required, locale);
            if (!isPhone(v.phone)) e.h_phone = tr(msg.phone, locale);
            if (!v.checkin) e.h_checkin = tr(msg.required, locale);
            else if (v.checkin < today()) e.h_checkin = tr(msg.past, locale);
            if (!v.checkout) e.h_checkout = tr(msg.required, locale);
            else if (v.checkin && v.checkout <= v.checkin) e.h_checkout = tr(msg.dates, locale);
            return e;
          },
        );
      }}
    >
      <Field name="h_name" label={T('الاسم', 'Name', 'Nom')} error={errors.h_name} locale={locale}>
        <input {...fieldProps('h_name', errors.h_name)} value={v.name} onChange={on('name')} autoComplete="name" />
      </Field>
      <Field name="h_phone" label={T('رقم واتساب', 'WhatsApp number', 'Numéro WhatsApp')} error={errors.h_phone} locale={locale}>
        <input {...fieldProps('h_phone', errors.h_phone)} value={v.phone} onChange={on('phone')} type="tel" dir="ltr" autoComplete="tel" />
      </Field>
      <Field name="h_destination" label={T('الوجهة', 'Destination', 'Destination')} locale={locale}>
        <select {...fieldProps('h_destination')} value={v.destination} onChange={on('destination')}>
          {destinations.map((d) => <option key={d.slug} value={d.slug}>{tr(d.name, locale)}</option>)}
        </select>
      </Field>
      <Field name="h_city" label={T('المدينة أو المنطقة', 'City or area', 'Ville ou quartier')} optional locale={locale}>
        <input {...fieldProps('h_city')} value={v.city} onChange={on('city')} />
      </Field>
      <Field name="h_checkin" label={T('تاريخ الدخول', 'Check-in', 'Arrivée')} error={errors.h_checkin} locale={locale}>
        <input {...fieldProps('h_checkin', errors.h_checkin)} value={v.checkin} onChange={on('checkin')} type="date" min={today()} />
      </Field>
      <Field name="h_checkout" label={T('تاريخ الخروج', 'Check-out', 'Départ')} error={errors.h_checkout} locale={locale}>
        <input {...fieldProps('h_checkout', errors.h_checkout)} value={v.checkout} onChange={on('checkout')} type="date" min={v.checkin || today()} />
      </Field>
      <Field name="h_rooms" label={T('عدد الغرف', 'Rooms', 'Chambres')} locale={locale}>
        <input {...fieldProps('h_rooms')} value={v.rooms} onChange={on('rooms')} type="number" min={1} max={40} />
      </Field>
      <Field name="h_guests" label={T('عدد النزلاء', 'Guests', 'Voyageurs')} locale={locale}>
        <input {...fieldProps('h_guests')} value={v.guests} onChange={on('guests')} type="number" min={1} max={120} />
      </Field>
      <Field name="h_category" label={T('فئة الإقامة', 'Accommodation type', 'Type d’hébergement')} optional locale={locale}>
        <select {...fieldProps('h_category')} value={v.category} onChange={on('category')}>
          <option value="">{T('بدون تفضيل', 'No preference', 'Sans préférence')}</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      <Field name="h_meals" label={T('الوجبات', 'Meals', 'Repas')} optional locale={locale}>
        <select {...fieldProps('h_meals')} value={v.meals} onChange={on('meals')}>
          <option value="">{T('بدون تفضيل', 'No preference', 'Sans préférence')}</option>
          {meals.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex h-13 rounded-full w-full items-center justify-center bg-mada-cyan font-semibold text-aqua-ink transition-colors hover:bg-cyan-bright">
          {T('أرسل طلب الفندق عبر واتساب', 'Send hotel request on WhatsApp', 'Envoyer la demande d’hôtel sur WhatsApp')}
        </button>
      </div>
    </form>
  );
}

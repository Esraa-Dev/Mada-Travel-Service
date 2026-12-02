'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { composeMessage, waLink, type RouteId } from '@/lib/whatsapp';

export type Errors = Record<string, string>;

export function useWaForm(locale: Locale, route: RouteId = 'sales') {
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  const submit = (
    heading: string,
    fields: [string, string | number | null | undefined][],
    validate: () => Errors,
  ) => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const link = waLink(route, composeMessage(locale, heading, fields));
    setSentLink(link);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return { errors, sentLink, submit, reset: () => setSentLink(null) };
}

export const msg = {
  required: { ar: 'هذا الحقل مطلوب', en: 'This field is required', fr: 'Ce champ est obligatoire' },
  phone: { ar: 'أدخل رقماً صحيحاً مع رمز الدولة', en: 'Enter a valid number with country code', fr: 'Saisissez un numéro valide avec l’indicatif du pays' },
  email: { ar: 'بريد إلكتروني غير صحيح', en: 'Invalid email address', fr: 'Adresse e-mail invalide' },
  dates: { ar: 'يجب أن يكون تاريخ المغادرة بعد الوصول', en: 'Departure must be after arrival', fr: 'Le départ doit être après l’arrivée' },
  past: { ar: 'اختر تاريخاً قادماً', en: 'Choose an upcoming date', fr: 'Choisissez une date à venir' },
  min1: { ar: 'مسافر واحد على الأقل', en: 'At least one traveller', fr: 'Au moins un voyageur' },
};

export const isPhone = (v: string) => /^\+?[\d\s()-]{8,20}$/.test(v.trim());
export const isEmail = (v: string) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const today = () => new Date().toISOString().slice(0, 10);
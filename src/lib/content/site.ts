import type { Language } from './types';

export interface ContactPoint {
  value: string;
  pending: boolean;
}

export interface WhatsAppRoute {
  id: 'sales' | 'custom' | 'b2b';
  label: Language;
  number: string;
  pending: boolean;
  responseTime: Language;
}

export interface SiteConfig {
  name: Language;
  shortName: Language;
  url: string;
  whatsapp: WhatsAppRoute[];
  phone: ContactPoint;
  email: ContactPoint;
  b2bEmail: ContactPoint;
  address: ContactPoint;
  licence: ContactPoint;
  social: { id: string; label: string; url: string; pending: boolean }[];
}

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_MADA_WHATSAPP_NUMBER?.replace(/\D/g, '')!;

export const siteConfig: SiteConfig = {
  name: {
    ar: 'مدى ترافل سيرفيس',
    en: 'Mada Travel Service',
    fr: 'Mada Travel Service',
  },
  shortName: { ar: 'مدى', en: 'MADA', fr: 'MADA' },
  url: process.env.NEXT_PUBLIC_SITE_URL!,

  whatsapp: [
    {
      id: 'sales',
      label: { ar: 'الباقات والأسعار', en: 'Packages & prices', fr: 'Circuits et tarifs' },
      number: WHATSAPP_NUMBER,
      pending: false,
      responseTime: { ar: 'رد فوري عبر واتساب', en: 'Immediate WhatsApp reply', fr: 'Réponse immédiate sur WhatsApp' },
    },
    {
      id: 'custom',
      label: { ar: 'برنامج مخصص', en: 'Custom program', fr: 'Programme sur mesure' },
      number: WHATSAPP_NUMBER,
      pending: false,
      responseTime: { ar: 'يُجهَّز برنامجك خلال 24 ساعة', en: 'Your program is prepared within 24 hours', fr: 'Votre programme est préparé sous 24 heures' },
    },
    {
      id: 'b2b',
      label: { ar: 'الشركات والوكالات', en: 'Agencies & partners', fr: 'Agences et partenaires' },
      number: WHATSAPP_NUMBER,
      pending: false,
      responseTime: { ar: 'فريق الشركاء', en: 'Partner desk', fr: 'Service partenaires' },
    },
  ],

  phone: { value: '+601121101176', pending: false },
  email: { value: 'info@madatravelco.com', pending: false },
  b2bEmail: { value: 'partners@example.com', pending: true },
  address: {
    value: '',
    pending: true,
  },
  licence: { value: '', pending: true },
  social: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/mada.travel.service', pending: false },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=10006463216619', pending: false },
    { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@madatravelservice', pending: false },
  ],
};
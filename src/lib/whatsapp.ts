import { siteConfig, type WhatsAppRoute } from './content/site';
import type { Locale } from './i18n';

export type RouteId = WhatsAppRoute['id'];

export function getRoute(id: RouteId): WhatsAppRoute {
  return siteConfig.whatsapp.find((r) => r.id === id) ?? siteConfig.whatsapp[0];
}

/** Builds a wa.me deep link with a pre-filled, structured message. */
export function waLink(route: RouteId, message: string): string {
  const r = getRoute(route);
  return `https://wa.me/${r.number}?text=${encodeURIComponent(message)}`;
}

/** Formats key/value lines into a readable WhatsApp message (skips empty values). */
export function composeMessage(locale: Locale, heading: string, fields: [string, string | number | null | undefined][]): string {
  const lines = fields
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
    .map(([k, v]) => `• ${k}: ${v}`);
  const sign = { ar: '— مُرسل من موقع مدى', en: '— Sent from the MADA website', fr: '— Envoyé depuis le site MADA' }[locale];
  return [heading, '', ...lines, '', sign].join('\n');
}

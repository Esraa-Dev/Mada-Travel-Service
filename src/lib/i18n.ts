import { Language } from "./content/types";

export const LOCALES = ['ar', 'en','fr'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'ar';



export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);
export const isSiteLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);
export const dir = (l: Locale) => (l === 'ar' ? 'rtl' : 'ltr');
export const tr = (value: Language, language: Locale) => value[language];

/** Reads a content string in any site locale; French falls back to English if a string has no translation yet. */
export const tx = (v: Language, l: Locale): string => (l === 'fr' ? (v.fr ?? v.en) : v[l]);

/** Content locale used for data that only exists in Arabic and English (e.g. number formatting). */
export const contentLocale = (l: Locale): Locale => (l === 'fr' ? 'en' : l);


/** Locale-aware href for internal links. `path` is locale-less, e.g. "/packages" or "". */
export function localeHref(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}

/** Western digits are used in both languages for prices/codes; Arabic text uses Arabic-Indic only where natural. */
export const fmtNumber = (n: number, l: Locale) =>
  new Intl.NumberFormat(l === 'ar' ? 'ar-EG-u-nu-latn' : l === 'fr' ? 'fr-FR' : 'en-GB').format(n);

/** Swap the locale segment of a pathname, preserving the rest of the path. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const parts = pathname.split('/');
  if (parts[1] && isSiteLocale(parts[1])) parts.splice(1, 1);
  const rest = parts.join('/').replace(/\/$/, '');
  return `/${to}${rest}`;
}

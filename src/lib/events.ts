'use client';
/** Tiny cross-component event bus (search overlay, WhatsApp sheet). */
export type MadaEvent = 'mada:search' | 'mada:wa';
export const emit = (name: MadaEvent, detail?: unknown) => window.dispatchEvent(new CustomEvent(name, { detail }));
export const on = (name: MadaEvent, fn: (detail: unknown) => void) => {
  const h = (e: Event) => fn((e as CustomEvent).detail);
  window.addEventListener(name, h);
  return () => window.removeEventListener(name, h);
};

'use client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

let registered = false;
export function registerGsap() {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: 'expo.out', duration: 1.1 });
  registered = true;
}

/**
 * Pins created later (e.g. the home hero's) add scroll space above other triggers. Every depth effect calls
 * this after building; one debounced refresh then re-measures everything in priority order.
 */
let refreshTimer: ReturnType<typeof setTimeout> | undefined;
export function queueRefresh() {
  if (typeof window === 'undefined') return;
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 300);
}
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => queueRefresh(), { once: true });
  document.fonts?.ready.then(() => queueRefresh());
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };

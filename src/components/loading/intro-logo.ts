/**
 * The intro artwork is the approved MADA dark logo SVG with mask/wrapper groups added for the
 * animation (artwork paths untouched). It is served as a static, long-cached file —
 * public/brand/intro-logo.svg (must be the ANIMATED intro SVG with intro-* ids) — instead of a ~100 KB string in the JS bundle, and preloaded
 * by the intro so the drawing can start as soon as the page is interactive.
 */
export const INTRO_LOGO_URL = '/brand/intro-logo.svg?v=3'; // bump ?v= whenever the file changes (it is long-cached)

let pending: Promise<string> | null = null;

/** Fetches the intro SVG markup once per page session (shared by the intro and loading.tsx). */
export function loadIntroLogo(): Promise<string> {
  pending ??= fetch(INTRO_LOGO_URL)
    .then((r) => {
      if (!r.ok) throw new Error(`intro logo: HTTP ${r.status}`);
      return r.text();
    })
    .catch((error: unknown) => {
      pending = null; // allow a retry on the next mount
      throw error;
    });
  return pending;
}

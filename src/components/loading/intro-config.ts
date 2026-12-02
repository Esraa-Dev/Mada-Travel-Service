/** Shared by IntroGate (client) and the locale layout's <head> script (server). */
export const INTRO_SEEN_KEY = 'mada.intro.seen';

/**
 * Inline <head> script. Runs before the body is painted and marks the document as intro-eligible only
 * when the page initially loaded is the home page, on a first visit in this tab, without reduced motion. CSS keeps the intro hidden otherwise, so
 * returning visitors (and no-JS visitors) never see it, and client-side navigations never replay it.
 */
export const INTRO_HEAD_SCRIPT = `try{if(/^\\/(ar|en|fr)\\/?$/.test(location.pathname)&&!sessionStorage.getItem('${INTRO_SEEN_KEY}')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-intro','')}catch(e){}`;
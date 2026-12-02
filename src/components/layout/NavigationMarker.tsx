'use client';

import { useEffect } from 'react';

/**
 * Marks the document once the visitor starts navigating inside the site (internal link click or
 * back/forward). The page-transition curtain (template.tsx + globals.css) only plays after that,
 * so the very first page load is never covered by an animation.
 */
export function NavigationMarker() {
  useEffect(() => {
    const root = document.documentElement;
    const mark = () => {
      // The curtain of the page being left has already "played" (it was hidden); keep it that way.
      document.querySelectorAll('.horizon-curtain').forEach((el) => el.setAttribute('data-done', ''));
      root.setAttribute('data-nav', '');
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.('a[href]');
      if (!link || link.getAttribute('target') === '_blank') return;
      const href = link.getAttribute('href') ?? '';
      // Same-page anchors and external links do not trigger a page transition.
      if (!href.startsWith('/') || href.startsWith('//')) return;
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname) return;
      mark();
    };
    document.addEventListener('click', onClick, true);
    window.addEventListener('popstate', mark);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('popstate', mark);
    };
  }, []);
  return null;
}

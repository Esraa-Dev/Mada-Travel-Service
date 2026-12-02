import { NextResponse, type NextRequest } from 'next/server';

const LOCALES = ['ar', 'en', 'fr'];


export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split('/')[1];
  if (LOCALES.includes(first)) return NextResponse.next();

  const accept = (req.headers.get('accept-language') ?? '').trim();
  const primary = accept.split(',')[0] ?? '';
  const locale = /^fr\b/i.test(primary) ? 'fr' : /^en\b/i.test(primary) ? 'en' : 'ar';
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/admin/:path*', '/admin', '/api/admin/:path*', '/((?!_next|admin|api|media|brand|photos|favicon|icon|apple-icon|manifest|robots|sitemap|.*\\..*).*)'],
};

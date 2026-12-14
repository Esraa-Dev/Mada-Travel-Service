import { NextResponse, type NextRequest } from 'next/server';

const LOCALES = ['ar', 'en', 'fr'];
const DEFAULT_LOCALE = 'ar';

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split('/')[1];
  if (LOCALES.includes(first)) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/admin/:path*', '/admin', '/api/admin/:path*', '/((?!_next|admin|api|media|brand|photos|favicon|icon|apple-icon|manifest|robots|sitemap|.*\\..*).*)'],
};
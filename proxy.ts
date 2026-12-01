import { NextResponse, type NextRequest } from 'next/server';

const demoPageRoutes = new Set([
  '/',
  '/dashboard',
  '/accounts',
  '/login',
  '/sign-in',
  '/signup',
  '/sign-up',
]);

export default function proxy(request: NextRequest) {
  const rawPathname = request.nextUrl.pathname;
  const pathname = rawPathname === '/' ? '/' : rawPathname.endsWith('/') ? rawPathname.slice(0, -1) : rawPathname;

  if (pathname.startsWith('/api/')) {
    if (pathname === '/api/auth/session') {
      return NextResponse.json(
        { user: null, session: null, demo: true },
        { headers: { 'Cache-Control': 'no-store, max-age=0' } },
      );
    }

    return NextResponse.json(
      { error: 'Backend features are disabled in this fictional demo.' },
      { status: 501, headers: { 'Cache-Control': 'no-store, max-age=0' } },
    );
  }

  if (demoPageRoutes.has(pathname)) return NextResponse.next();

  const destination = request.nextUrl.clone();
  destination.pathname = '/dashboard';
  destination.search = '';
  return NextResponse.redirect(destination);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};

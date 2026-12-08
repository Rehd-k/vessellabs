import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  ADMIN_SESSION_COOKIE,
  isAdminAuthConfigured,
  readAdminSessionToken,
} from '@/lib/admin/session-token';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isLoginPage = pathname === '/admin/login';
  const isLoginApi = pathname === '/api/admin/login';
  const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
  const isAdminApi = pathname.startsWith('/api/admin/');

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  if (!isAdminAuthConfigured()) {
    if (isLoginPage || isLoginApi) return NextResponse.next();
    if (isAdminApi) {
      return NextResponse.json(
        { error: 'Admin auth is not configured. Set ADMIN_PASSWORD.' },
        { status: 503 },
      );
    }
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  if (isLoginPage || isLoginApi) {
    const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    if (isLoginPage && (await readAdminSessionToken(token))) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (await readAdminSessionToken(token)) {
    return NextResponse.next();
  }

  if (isAdminApi) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const login = new URL('/admin/login', request.url);
  login.searchParams.set('next', pathname);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ['/admin', '/admin/:path*', '/api/admin/:path*'],
};

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Read the HTTP-only cookie sent by NestJS
  const token = request.cookies.get('access_token')?.value;

  const urlPath = request.nextUrl.pathname;

  // Protect exact root '/'
  const isExactHome = urlPath === '/';

  // Protect deep paths
  const protectedRoutes = ['/dashboard', '/profile', '/settings', '/checkout'];
  const isProtectedRoute = isExactHome || protectedRoutes.some(route => urlPath.startsWith(route));

  const authRoutes = ['/signin', '/signup'];
  const isAuthRoute = authRoutes.some(route => urlPath.startsWith(route));

  // If user tries to access a protected page without a token, redirect to /signin
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  // If logged-in user tries to see the login page, redirect to home
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Matcher defines which routes bypass the edge middleware (like static files and api routes)
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};

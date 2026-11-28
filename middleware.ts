import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  extractLocaleFromPathname,
  negotiateLocale,
  SUPPORTED_LOCALES,
} from './lib/utils/locale';

/**
 * Default locale used when no preference is detected
 * Never inferred from IP geolocation or other runtime data
 */
const DEFAULT_LOCALE = 'en';

/**
 * Safe query parameters that should be preserved during locale redirects
 */
const SAFE_QUERY_PARAMS = ['q', 'page', 'pageSize', 'sort', 'filters', 'category'];

/**
 * Sensitive query parameters that must NOT be forwarded in redirects
 */
const SENSITIVE_QUERY_PARAMS = ['token', 'session', 'auth', 'password', 'otp'];

/**
 * Middleware for locale detection and routing
 * 
 * Detection priority hierarchy:
 * 1. Locale cookie (NEXT_LOCALE)
 * 2. Accept-Language header
 * 3. Configured default locale (en)
 * 
 * Sets NEXT_LOCALE cookie with:
 * - HttpOnly=true (prevents client-side JavaScript access)
 * - SameSite=Strict (CSRF protection)
 * - maxAge=31536000 (1 year)
 * - path=/ (available across entire site)
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1. Check if locale already in URL path → pass through
  const pathnameLocale = extractLocaleFromPathname(pathname);
  if (pathnameLocale) {
    return NextResponse.next();
  }

  // 2. Priority: locale cookie → Accept-Language header → explicit default
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  const headerLocale = negotiateLocale(
    request.headers.get('accept-language'),
    [...SUPPORTED_LOCALES]
  );
  
  // Validate cookie locale is actually supported (defensive check)
  const validCookieLocale = cookieLocale && SUPPORTED_LOCALES.includes(cookieLocale as any)
    ? cookieLocale
    : null;

  const locale = validCookieLocale || headerLocale || DEFAULT_LOCALE;

  // 3. Redirect to localized path, preserving safe query params
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;

  // Filter query parameters - preserve only safe params
  if (search) {
    const params = new URLSearchParams(search);
    const filteredParams = new URLSearchParams();

    for (const [key, value] of params.entries()) {
      // Only preserve safe query parameters, exclude sensitive ones
      if (
        SAFE_QUERY_PARAMS.includes(key) &&
        !SENSITIVE_QUERY_PARAMS.includes(key)
      ) {
        filteredParams.set(key, value);
      }
    }

    url.search = filteredParams.toString();
  }

  const response = NextResponse.redirect(url);

  // 4. Set NEXT_LOCALE cookie with all required security flags
  response.cookies.set('NEXT_LOCALE', locale, {
    httpOnly: true,           // Prevent client-side JavaScript access
    sameSite: 'strict',       // CSRF protection - only sent with same-site requests
    maxAge: 31536000,         // 1 year (in seconds)
    path: '/',                // Available across entire site
    secure: process.env.NODE_ENV === 'production', // HTTPS only in production
  });

  return response;
}

/**
 * Matcher configuration: run middleware on all paths except:
 * - Static files (images, fonts, etc.)
 * - Next.js internals (_next/)
 * - API routes (api/)
 * - Favicon and other root-level static assets
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (root static files)
     * - Files with extensions (.jpg, .png, .svg, etc.)
     * - api/ routes
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)',
  ],
};

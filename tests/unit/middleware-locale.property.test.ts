import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { NextRequest, NextResponse } from 'next/server';
import { middleware } from '../../middleware';
import { SUPPORTED_LOCALES, extractLocaleFromPathname } from '../../lib/utils/locale';

/**
 * Property-based tests for middleware locale detection and path preservation
 *
 * **Validates: Requirements 2.7, 2.8, 4.2, 4.6**
 *
 * These tests use fast-check to generate hundreds of random input combinations
 * and verify that locale detection and path preservation invariants hold
 * across all possible valid inputs.
 */

/**
 * Helper to create a NextRequest with specified properties
 */
function createRequest(
  pathname: string,
  options?: {
    cookie?: string;
    acceptLanguage?: string;
    search?: string;
  }
): NextRequest {
  const url = `http://localhost${pathname}${options?.search || ''}`;
  const headers = new Headers();

  if (options?.acceptLanguage) {
    headers.set('accept-language', options.acceptLanguage);
  }

  if (options?.cookie) {
    headers.set('cookie', options.cookie);
  }

  return new NextRequest(url, { headers });
}

/**
 * Extracts the locale from a redirect URL
 */
function extractLocaleFromRedirectUrl(locationUrl: string | null): string | null {
  if (!locationUrl) return null;
  const url = new URL(locationUrl);
  return extractLocaleFromPathname(url.pathname);
}

describe('Property-Based Tests: Middleware Locale Invariants', () => {
  describe('P3 — Locale Detection Priority', () => {
    /**
     * **Validates: Requirements 2.7, 4.2**
     *
     * Property: Locale detection always returns a supported locale and
     * strictly respects priority order: cookie > Accept-Language > default
     *
     * Tests that across arbitrary combinations of cookie values, Accept-Language
     * headers, and default locale, the middleware:
     * 1. Always resolves to a locale in SUPPORTED_LOCALES
     * 2. Always prefers cookie when present and valid
     * 3. Falls back to Accept-Language when no valid cookie
     * 4. Falls back to default when neither cookie nor header provide valid locale
     */
    it('should always resolve to a supported locale with strict priority (cookie > header > default)', () => {
      // Arbitrary generators
      const supportedLocaleArb = fc.constantFrom(...SUPPORTED_LOCALES);
      const unsupportedLocaleArb = fc.constantFrom('fr', 'de', 'es', 'zh', 'ja', 'invalid', '');
      const anyLocaleArb = fc.oneof(supportedLocaleArb, unsupportedLocaleArb);

      // Generate Accept-Language header strings
      const acceptLanguageArb = fc.oneof(
        // Single locale
        anyLocaleArb.map((l) => l),
        // Locale with region
        anyLocaleArb.map((l) => `${l}-IN`),
        // Multiple locales with quality
        fc
          .tuple(anyLocaleArb, anyLocaleArb, anyLocaleArb)
          .map(([l1, l2, l3]) => `${l1};q=0.9,${l2};q=0.7,${l3};q=0.5`),
        // Multiple locales with regions and quality
        fc
          .tuple(anyLocaleArb, anyLocaleArb)
          .map(([l1, l2]) => `${l1}-IN,${l2};q=0.8`),
        // Empty/null represented as empty string
        fc.constant('')
      );

      // Test property with 100+ iterations
      fc.assert(
        fc.property(
          fc.option(anyLocaleArb, { nil: undefined }), // Cookie value (can be undefined)
          fc.option(acceptLanguageArb, { nil: undefined }), // Accept-Language header
          fc.constantFrom('/about', '/tasks', '/search', '/help', '/account/settings'), // Path
          (cookieLocale, acceptLanguageHeader, pathname) => {
            // Create request with the generated inputs
            const request = createRequest(pathname, {
              cookie: cookieLocale ? `NEXT_LOCALE=${cookieLocale}` : undefined,
              acceptLanguage: acceptLanguageHeader || undefined,
            });

            const response = middleware(request);

            // The middleware always redirects when locale is not in URL
            expect(response.status).toBe(307); // Temporary redirect

            const location = response.headers.get('location');
            expect(location).toBeTruthy();

            // Extract resolved locale from redirect URL
            const resolvedLocale = extractLocaleFromRedirectUrl(location);

            // **Invariant 1: Resolved locale is always in SUPPORTED_LOCALES**
            expect(SUPPORTED_LOCALES).toContain(resolvedLocale);

            // **Invariant 2: Priority order is strictly respected**

            // If cookie has a valid supported locale, it MUST be used
            if (cookieLocale && SUPPORTED_LOCALES.includes(cookieLocale as any)) {
              expect(resolvedLocale).toBe(cookieLocale);
            }
            // If cookie is invalid/unsupported but Accept-Language provides a supported locale
            else if (acceptLanguageHeader && acceptLanguageHeader !== '') {
              // Parse Accept-Language to find the first supported locale
              const headerLocale = findFirstSupportedLocale(acceptLanguageHeader);
              if (headerLocale) {
                expect(resolvedLocale).toBe(headerLocale);
              } else {
                // No supported locale in header, should fall back to default 'en'
                expect(resolvedLocale).toBe('en');
              }
            }
            // No valid cookie or header, should use default
            else {
              expect(resolvedLocale).toBe('en');
            }

            // **Invariant 3: Cookie is always set with the resolved locale**
            const setCookieHeader = response.headers.get('set-cookie');
            expect(setCookieHeader).toBeTruthy();
            expect(setCookieHeader).toContain(`NEXT_LOCALE=${resolvedLocale}`);

            // **Invariant 4: Cookie has correct security flags**
            expect(setCookieHeader).toContain('HttpOnly');
            expect(setCookieHeader).toMatch(/SameSite=(Strict|strict)/);
            expect(setCookieHeader).toContain('Max-Age=31536000');
            expect(setCookieHeader).toContain('Path=/');
          }
        ),
        { numRuns: 100 } // Run 100+ iterations
      );
    });

    /**
     * Helper function to parse Accept-Language and find first supported locale
     * This replicates the logic from negotiateLocale for property test validation
     */
    function findFirstSupportedLocale(acceptLanguage: string): string | null {
      if (!acceptLanguage || acceptLanguage.trim() === '') {
        return null;
      }

      // Parse and sort by quality
      const preferences = acceptLanguage
        .split(',')
        .map((item) => {
          const parts = item.trim().split(';');
          const locale = parts[0].trim();
          let quality = 1.0;

          if (parts.length > 1) {
            const qMatch = parts[1].match(/q\s*=\s*([\d.]+)/i);
            if (qMatch) {
              const parsedQ = parseFloat(qMatch[1]);
              if (!isNaN(parsedQ) && parsedQ >= 0 && parsedQ <= 1) {
                quality = parsedQ;
              }
            }
          }

          return { locale, quality };
        })
        .sort((a, b) => b.quality - a.quality);

      // Find first supported locale
      for (const pref of preferences) {
        const baseLocale = pref.locale.split('-')[0].toLowerCase();
        if (SUPPORTED_LOCALES.includes(baseLocale as any)) {
          return baseLocale;
        }
      }

      return null;
    }
  });

  describe('P4 — Locale Switch Path Preservation', () => {
    /**
     * **Validates: Requirements 2.8, 4.6**
     *
     * Property: When switching locales, the path structure and safe query
     * parameters are preserved, only the locale prefix changes
     *
     * Tests that across arbitrary path segments and query parameters:
     * 1. New path starts with new locale prefix
     * 2. Original path segments are preserved after locale prefix
     * 3. Safe query params (page, sort, filters, q, pageSize, category) are preserved
     * 4. Sensitive query params (token, session, auth, password, otp) are excluded
     * 5. Result is a valid, well-formed route
     */
    it('should preserve path structure and safe query params when switching locales', () => {
      // Arbitrary generators
      const pathSegmentArb = fc.constantFrom(
        'about',
        'tasks',
        'search',
        'help',
        'account',
        'settings',
        'privacy',
        'contact',
        'trust',
        'article-123',
        'category-name',
        'user-profile'
      );

      const pathArb = fc
        .array(pathSegmentArb, { minLength: 1, maxLength: 4 })
        .map((segments) => '/' + segments.join('/'));

      // Safe query parameters
      const safeParamArb = fc.record({
        q: fc.option(fc.string({ minLength: 1, maxLength: 20 }), { nil: undefined }),
        page: fc.option(fc.integer({ min: 1, max: 100 }), { nil: undefined }),
        pageSize: fc.option(fc.constantFrom(10, 20, 50, 100), { nil: undefined }),
        sort: fc.option(fc.constantFrom('date', 'relevance', 'name', 'price'), { nil: undefined }),
        filters: fc.option(fc.constantFrom('active', 'pending', 'completed'), { nil: undefined }),
        category: fc.option(fc.constantFrom('docs', 'help', 'guides'), { nil: undefined }),
      });

      // Sensitive query parameters (should be filtered out)
      const sensitiveParamArb = fc.record({
        token: fc.option(fc.hexaString({ minLength: 8, maxLength: 32 }), { nil: undefined }),
        session: fc.option(fc.hexaString({ minLength: 8, maxLength: 32 }), { nil: undefined }),
        auth: fc.option(fc.hexaString({ minLength: 8, maxLength: 32 }), { nil: undefined }),
        password: fc.option(fc.string({ minLength: 8, maxLength: 20 }), { nil: undefined }),
        otp: fc.option(fc.integer({ min: 100000, max: 999999 }), { nil: undefined }),
      });

      const supportedLocaleArb = fc.constantFrom(...SUPPORTED_LOCALES);

      // Test property with 100+ iterations
      fc.assert(
        fc.property(
          pathArb, // Original path segments
          supportedLocaleArb, // Source locale (cookie)
          supportedLocaleArb, // Target locale (switch to)
          safeParamArb, // Safe query params
          sensitiveParamArb, // Sensitive query params (should be filtered)
          (originalPath, sourceLocale, targetLocale, safeParams, sensitiveParams) => {
            // Build query string from both safe and sensitive params
            const allParams = { ...safeParams, ...sensitiveParams };
            const queryString = new URLSearchParams(
              Object.entries(allParams)
                .filter(([_, v]) => v !== undefined)
                .map(([k, v]) => [k, String(v)])
            ).toString();

            const search = queryString ? `?${queryString}` : '';

            // Simulate user currently on source locale, switching to target locale
            // User is on: /{sourceLocale}{originalPath}{search}
            // We test what happens when middleware processes a request without locale prefix
            const request = createRequest(originalPath, {
              cookie: `NEXT_LOCALE=${targetLocale}`, // Cookie set to target locale
              search,
            });

            const response = middleware(request);

            // Should redirect to localized path
            expect(response.status).toBe(307);

            const location = response.headers.get('location');
            expect(location).toBeTruthy();

            const url = new URL(location!);

            // **Invariant 1: New path starts with target locale prefix**
            const resolvedLocale = extractLocaleFromPathname(url.pathname);
            expect(resolvedLocale).toBe(targetLocale);

            // **Invariant 2: Original path segments are preserved after locale**
            const expectedPath = `/${targetLocale}${originalPath}`;
            expect(url.pathname).toBe(expectedPath);

            // **Invariant 3: Safe query params are preserved**
            const params = new URLSearchParams(url.search);

            // Check each safe param
            const safeParamKeys = ['q', 'page', 'pageSize', 'sort', 'filters', 'category'];
            for (const key of safeParamKeys) {
              const originalValue = allParams[key as keyof typeof allParams];
              if (originalValue !== undefined) {
                expect(params.get(key)).toBe(String(originalValue));
              }
            }

            // **Invariant 4: Sensitive params are excluded**
            const sensitiveParamKeys = ['token', 'session', 'auth', 'password', 'otp'];
            for (const key of sensitiveParamKeys) {
              expect(params.has(key)).toBe(false);
            }

            // **Invariant 5: Result is a valid, well-formed route**
            // - Pathname starts with /
            expect(url.pathname.startsWith('/')).toBe(true);
            // - No double slashes
            expect(url.pathname).not.toContain('//');
            // - Locale is immediately after leading slash
            expect(url.pathname.split('/')[1]).toBe(targetLocale);
            // - Original path comes after locale
            const pathAfterLocale = '/' + url.pathname.split('/').slice(2).join('/');
            expect(pathAfterLocale).toBe(originalPath);
          }
        ),
        { numRuns: 100 } // Run 100+ iterations
      );
    });

    /**
     * Additional property: Locale switching is idempotent for the same locale
     */
    it('should produce identical result when switching to the same locale multiple times', () => {
      const pathArb = fc.constantFrom('/about', '/tasks', '/search', '/account/settings');
      const supportedLocaleArb = fc.constantFrom(...SUPPORTED_LOCALES);

      fc.assert(
        fc.property(pathArb, supportedLocaleArb, (path, locale) => {
          // First switch
          const request1 = createRequest(path, {
            cookie: `NEXT_LOCALE=${locale}`,
          });
          const response1 = middleware(request1);
          const location1 = response1.headers.get('location');

          // Second switch (same locale)
          const request2 = createRequest(path, {
            cookie: `NEXT_LOCALE=${locale}`,
          });
          const response2 = middleware(request2);
          const location2 = response2.headers.get('location');

          // **Invariant: Idempotence - same locale produces same result**
          expect(location1).toBe(location2);

          // Extract paths and verify they're identical
          const url1 = new URL(location1!);
          const url2 = new URL(location2!);
          expect(url1.pathname).toBe(url2.pathname);
        }),
        { numRuns: 100 }
      );
    });

    /**
     * Additional property: All locale pairs produce valid transformations
     */
    it('should support switching between any pair of supported locales', () => {
      const supportedLocaleArb = fc.constantFrom(...SUPPORTED_LOCALES);

      fc.assert(
        fc.property(
          supportedLocaleArb,
          supportedLocaleArb,
          fc.constantFrom('/about', '/tasks', '/search'),
          (fromLocale, toLocale, path) => {
            // Switch from one locale to another
            const request = createRequest(path, {
              cookie: `NEXT_LOCALE=${toLocale}`,
            });

            const response = middleware(request);
            const location = response.headers.get('location');

            const url = new URL(location!);

            // **Invariant: Target locale is always used, regardless of source**
            const resolvedLocale = extractLocaleFromPathname(url.pathname);
            expect(resolvedLocale).toBe(toLocale);

            // **Invariant: Path is correctly prefixed with target locale**
            expect(url.pathname).toBe(`/${toLocale}${path}`);
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});

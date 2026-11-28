import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest, NextResponse } from 'next/server';
import { middleware } from '../../middleware';

/**
 * Test suite for middleware locale detection and cookie persistence
 * 
 * Validates:
 * - Locale detection priority: cookie → Accept-Language → default
 * - Cookie persistence with correct security flags
 * - Safe query parameter preservation
 * - Sensitive parameter filtering
 */
describe('middleware - locale detection and cookie persistence', () => {
  beforeEach(() => {
    // Reset any mocks between tests
    vi.clearAllMocks();
  });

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

  describe('Locale already in URL', () => {
    it('should pass through when URL already contains supported locale', () => {
      const request = createRequest('/en/about');
      const response = middleware(request);

      // Should return NextResponse.next() - not a redirect
      expect(response.status).toBe(200);
    });

    it('should pass through for all supported locales', () => {
      const locales = ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or'];

      locales.forEach((locale) => {
        const request = createRequest(`/${locale}/about`);
        const response = middleware(request);
        expect(response.status).toBe(200);
      });
    });
  });

  describe('Cookie priority', () => {
    it('should prioritize NEXT_LOCALE cookie over Accept-Language header', () => {
      const request = createRequest('/about', {
        cookie: 'NEXT_LOCALE=hi',
        acceptLanguage: 'ta-IN,en;q=0.9',
      });

      const response = middleware(request);

      // Should redirect to Hindi (from cookie), not Tamil (from header)
      expect(response.status).toBe(307); // Temporary redirect
      expect(response.headers.get('location')).toBe('http://localhost/hi/about');
    });

    it('should set NEXT_LOCALE cookie with correct security flags', () => {
      const request = createRequest('/about', {
        cookie: 'NEXT_LOCALE=hi',
      });

      const response = middleware(request);
      const setCookieHeader = response.headers.get('set-cookie');

      expect(setCookieHeader).toContain('NEXT_LOCALE=hi');
      expect(setCookieHeader).toContain('HttpOnly');
      expect(setCookieHeader).toMatch(/SameSite=(Strict|strict)/); // Case-insensitive check
      expect(setCookieHeader).toContain('Max-Age=31536000'); // 1 year
      expect(setCookieHeader).toContain('Path=/');
    });

    it('should fall back to Accept-Language when cookie has unsupported locale', () => {
      const request = createRequest('/about', {
        cookie: 'NEXT_LOCALE=fr', // Unsupported locale
        acceptLanguage: 'ta-IN,en;q=0.9',
      });

      const response = middleware(request);

      // Should use Tamil from Accept-Language, not invalid cookie
      expect(response.headers.get('location')).toBe('http://localhost/ta/about');
    });
  });

  describe('Accept-Language header fallback', () => {
    it('should use Accept-Language when no cookie is present', () => {
      const request = createRequest('/about', {
        acceptLanguage: 'hi-IN,en;q=0.9',
      });

      const response = middleware(request);

      expect(response.headers.get('location')).toBe('http://localhost/hi/about');
    });

    it('should use highest quality locale from Accept-Language', () => {
      const request = createRequest('/about', {
        acceptLanguage: 'ta-IN;q=0.8,hi;q=0.9,en;q=0.7',
      });

      const response = middleware(request);

      // Hindi has highest quality (0.9)
      expect(response.headers.get('location')).toBe('http://localhost/hi/about');
    });

    it('should set cookie for detected Accept-Language locale', () => {
      const request = createRequest('/about', {
        acceptLanguage: 'hi-IN,en;q=0.9',
      });

      const response = middleware(request);
      const setCookieHeader = response.headers.get('set-cookie');

      expect(setCookieHeader).toContain('NEXT_LOCALE=hi');
    });
  });

  describe('Default locale fallback', () => {
    it('should use default locale (en) when no cookie or header present', () => {
      const request = createRequest('/about');
      const response = middleware(request);

      expect(response.headers.get('location')).toBe('http://localhost/en/about');
    });

    it('should set cookie for default locale', () => {
      const request = createRequest('/about');
      const response = middleware(request);
      const setCookieHeader = response.headers.get('set-cookie');

      expect(setCookieHeader).toContain('NEXT_LOCALE=en');
    });

    it('should fall back to default when Accept-Language has no supported locales', () => {
      const request = createRequest('/about', {
        acceptLanguage: 'fr-FR,de-DE',
      });

      const response = middleware(request);

      expect(response.headers.get('location')).toBe('http://localhost/en/about');
    });
  });

  describe('Query parameter handling', () => {
    it('should preserve safe query parameters', () => {
      const request = createRequest('/search', {
        search: '?q=test&page=2&pageSize=20&sort=relevance&filters=active&category=docs',
      });

      const response = middleware(request);
      const location = response.headers.get('location');

      expect(location).toContain('q=test');
      expect(location).toContain('page=2');
      expect(location).toContain('pageSize=20');
      expect(location).toContain('sort=relevance');
      expect(location).toContain('filters=active');
      expect(location).toContain('category=docs');
    });

    it('should filter out sensitive query parameters', () => {
      const request = createRequest('/about', {
        search: '?q=test&token=secret123&session=abc&auth=xyz&password=pass&otp=123456',
      });

      const response = middleware(request);
      const location = response.headers.get('location');

      // Safe param should be preserved
      expect(location).toContain('q=test');

      // Sensitive params should be removed
      expect(location).not.toContain('token');
      expect(location).not.toContain('session');
      expect(location).not.toContain('auth');
      expect(location).not.toContain('password');
      expect(location).not.toContain('otp');
    });

    it('should handle mixed safe and unsafe parameters correctly', () => {
      const request = createRequest('/search', {
        search: '?q=search&page=1&token=secret&sort=date',
      });

      const response = middleware(request);
      const location = response.headers.get('location');

      expect(location).toContain('q=search');
      expect(location).toContain('page=1');
      expect(location).toContain('sort=date');
      expect(location).not.toContain('token');
    });
  });

  describe('Cookie persistence verification', () => {
    it('should read NEXT_LOCALE cookie in subsequent request', () => {
      // First request - sets cookie
      const firstRequest = createRequest('/about', {
        acceptLanguage: 'hi-IN',
      });
      const firstResponse = middleware(firstRequest);
      const setCookieHeader = firstResponse.headers.get('set-cookie');

      expect(setCookieHeader).toContain('NEXT_LOCALE=hi');

      // Second request - uses cookie (no Accept-Language header)
      const secondRequest = createRequest('/contact', {
        cookie: 'NEXT_LOCALE=hi',
      });
      const secondResponse = middleware(secondRequest);

      // Should redirect to Hindi based on cookie
      expect(secondResponse.headers.get('location')).toBe('http://localhost/hi/contact');
    });

    it('should prioritize cookie over different Accept-Language in subsequent requests', () => {
      const request = createRequest('/about', {
        cookie: 'NEXT_LOCALE=hi',
        acceptLanguage: 'ta-IN', // Different language
      });

      const response = middleware(request);

      // Cookie should win
      expect(response.headers.get('location')).toBe('http://localhost/hi/about');
    });
  });

  describe('Edge cases', () => {
    it('should handle root path correctly', () => {
      const request = createRequest('/', {
        cookie: 'NEXT_LOCALE=hi',
      });

      const response = middleware(request);

      // Root path may or may not have trailing slash depending on Next.js normalization
      expect(response.headers.get('location')).toMatch(/^http:\/\/localhost\/hi\/?$/);
    });

    it('should handle deep nested paths', () => {
      const request = createRequest('/account/settings/privacy', {
        cookie: 'NEXT_LOCALE=ta',
      });

      const response = middleware(request);

      expect(response.headers.get('location')).toBe('http://localhost/ta/account/settings/privacy');
    });

    it('should handle empty search string', () => {
      const request = createRequest('/about', {
        search: '',
      });

      const response = middleware(request);

      // Should not have trailing ?
      const location = response.headers.get('location');
      expect(location).toBe('http://localhost/en/about');
    });
  });
});

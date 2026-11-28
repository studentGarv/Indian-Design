import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { middleware } from '../../middleware';

/**
 * Integration tests for middleware locale cookie persistence
 * 
 * These tests verify the complete flow described in task 16.3:
 * - After redirect, subsequent request includes NEXT_LOCALE cookie in headers
 * - Middleware reads it correctly and prioritizes it over Accept-Language
 */
describe('middleware - cookie persistence integration', () => {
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
   * Extracts cookie value from Set-Cookie header
   */
  function extractCookieValue(setCookieHeader: string | null): string | null {
    if (!setCookieHeader) return null;
    const match = setCookieHeader.match(/NEXT_LOCALE=([^;]+)/);
    return match ? match[1] : null;
  }

  it('should set NEXT_LOCALE cookie with all security flags on first visit', () => {
    // First visit: no cookie, Accept-Language header present
    const firstRequest = createRequest('/about', {
      acceptLanguage: 'hi-IN,en;q=0.9',
    });

    const firstResponse = middleware(firstRequest);
    const setCookieHeader = firstResponse.headers.get('set-cookie');

    // Verify redirect happened
    expect(firstResponse.status).toBe(307);
    expect(firstResponse.headers.get('location')).toBe('http://localhost/hi/about');

    // Verify cookie was set with correct value
    expect(setCookieHeader).toBeTruthy();
    const cookieValue = extractCookieValue(setCookieHeader);
    expect(cookieValue).toBe('hi');

    // Verify all security flags are present
    expect(setCookieHeader).toContain('HttpOnly');
    expect(setCookieHeader).toMatch(/SameSite=(Strict|strict)/);
    expect(setCookieHeader).toContain('Max-Age=31536000'); // 1 year
    expect(setCookieHeader).toContain('Path=/');
  });

  it('should read NEXT_LOCALE cookie in subsequent request and prioritize it', () => {
    // Simulate first visit with Accept-Language
    const firstRequest = createRequest('/about', {
      acceptLanguage: 'hi-IN,en;q=0.9',
    });
    const firstResponse = middleware(firstRequest);
    const setCookieHeader = firstResponse.headers.get('set-cookie');
    const cookieValue = extractCookieValue(setCookieHeader);

    expect(cookieValue).toBe('hi');

    // Subsequent request: includes cookie from first request
    // Also includes different Accept-Language to verify cookie takes priority
    const secondRequest = createRequest('/contact', {
      cookie: `NEXT_LOCALE=${cookieValue}`,
      acceptLanguage: 'ta-IN,en;q=0.9', // Different language
    });

    const secondResponse = middleware(secondRequest);

    // Should redirect to Hindi (from cookie), NOT Tamil (from Accept-Language)
    expect(secondResponse.status).toBe(307);
    expect(secondResponse.headers.get('location')).toBe('http://localhost/hi/contact');

    // Cookie should be set again (to refresh expiry)
    const secondSetCookie = secondResponse.headers.get('set-cookie');
    expect(extractCookieValue(secondSetCookie)).toBe('hi');
  });

  it('should maintain locale preference across multiple page navigations', () => {
    // First request: sets cookie to Tamil based on Accept-Language
    const req1 = createRequest('/home', {
      acceptLanguage: 'ta-IN',
    });
    const res1 = middleware(req1);
    const cookie = extractCookieValue(res1.headers.get('set-cookie'));
    expect(cookie).toBe('ta');

    // Second navigation: cookie persists
    const req2 = createRequest('/about', {
      cookie: `NEXT_LOCALE=${cookie}`,
    });
    const res2 = middleware(req2);
    expect(res2.headers.get('location')).toBe('http://localhost/ta/about');

    // Third navigation: still using same locale
    const req3 = createRequest('/contact', {
      cookie: `NEXT_LOCALE=${cookie}`,
    });
    const res3 = middleware(req3);
    expect(res3.headers.get('location')).toBe('http://localhost/ta/contact');
  });

  it('should allow cookie to override default locale behavior', () => {
    // Without cookie: should use default locale (en)
    const requestWithoutCookie = createRequest('/about');
    const responseWithoutCookie = middleware(requestWithoutCookie);
    expect(responseWithoutCookie.headers.get('location')).toBe('http://localhost/en/about');

    // With cookie: should use cookie locale
    const requestWithCookie = createRequest('/about', {
      cookie: 'NEXT_LOCALE=hi',
    });
    const responseWithCookie = middleware(requestWithCookie);
    expect(responseWithCookie.headers.get('location')).toBe('http://localhost/hi/about');
  });

  it('should preserve safe query parameters while maintaining cookie preference', () => {
    // First request: establishes Hindi preference
    const req1 = createRequest('/search', {
      acceptLanguage: 'hi-IN',
      search: '?q=test&page=2&sort=relevance',
    });
    const res1 = middleware(req1);
    const cookie = extractCookieValue(res1.headers.get('set-cookie'));
    expect(cookie).toBe('hi');

    // Location should preserve query params
    const location1 = res1.headers.get('location');
    expect(location1).toContain('q=test');
    expect(location1).toContain('page=2');
    expect(location1).toContain('sort=relevance');
    expect(location1).toContain('/hi/');

    // Second request: cookie maintains locale, new query params
    const req2 = createRequest('/search', {
      cookie: `NEXT_LOCALE=${cookie}`,
      search: '?q=newquery&page=1&filters=active',
    });
    const res2 = middleware(req2);

    const location2 = res2.headers.get('location');
    expect(location2).toContain('/hi/'); // Same locale from cookie
    expect(location2).toContain('q=newquery');
    expect(location2).toContain('page=1');
    expect(location2).toContain('filters=active');
  });

  it('should handle cookie expiry by falling back to Accept-Language', () => {
    // Simulate expired or invalid cookie by omitting it
    // Accept-Language should be used as fallback
    const request = createRequest('/about', {
      acceptLanguage: 'te-IN,en;q=0.8', // Telugu
      // No cookie present (simulating expiry or deletion)
    });

    const response = middleware(request);

    // Should use Telugu from Accept-Language
    expect(response.headers.get('location')).toBe('http://localhost/te/about');

    // Should set new cookie
    const setCookie = response.headers.get('set-cookie');
    expect(extractCookieValue(setCookie)).toBe('te');
  });

  it('should handle all 10 supported locales via cookie', () => {
    const supportedLocales = ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or'];

    supportedLocales.forEach((locale) => {
      const request = createRequest('/about', {
        cookie: `NEXT_LOCALE=${locale}`,
      });

      const response = middleware(request);

      expect(response.headers.get('location')).toBe(`http://localhost/${locale}/about`);

      // Verify cookie is refreshed with same locale
      const setCookie = response.headers.get('set-cookie');
      expect(extractCookieValue(setCookie)).toBe(locale);
    });
  });

  it('should filter sensitive params while maintaining cookie-based locale', () => {
    const request = createRequest('/callback', {
      cookie: 'NEXT_LOCALE=hi',
      search: '?token=secret123&session=abc&q=search&auth=xyz',
    });

    const response = middleware(request);
    const location = response.headers.get('location');

    // Should maintain Hindi locale from cookie
    expect(location).toContain('/hi/');

    // Safe param should be preserved
    expect(location).toContain('q=search');

    // Sensitive params should be filtered (check specific query param format)
    expect(location).not.toMatch(/[?&]token=/);
    expect(location).not.toMatch(/[?&]session=/);
    expect(location).not.toMatch(/[?&]auth=/);
  });

  it('should set secure flag in production environment', () => {
    // Note: This test verifies the logic exists in the code
    // The actual secure flag behavior depends on NODE_ENV at runtime

    const request = createRequest('/about', {
      acceptLanguage: 'hi-IN',
    });

    const response = middleware(request);
    const setCookieHeader = response.headers.get('set-cookie');

    // In development (test environment), Secure flag should NOT be present
    // In production, it should be present
    // This test documents the expected behavior
    expect(setCookieHeader).toBeTruthy();

    // The middleware code has: secure: process.env.NODE_ENV === 'production'
    // In test environment (not production), Secure should not be set
    if (process.env.NODE_ENV === 'production') {
      expect(setCookieHeader).toMatch(/; Secure/);
    } else {
      // In development/test, Secure flag is omitted
      expect(setCookieHeader).not.toMatch(/; Secure(?=;|$)/);
    }
  });
});

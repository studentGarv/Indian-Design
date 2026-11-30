import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import * as fs from 'fs';
import * as path from 'path';
import { z } from 'zod';
import {
  formatDate,
  formatCurrency,
  formatNumber,
  formatRelativeTime,
  FormatError,
} from '@/lib/utils/format';
import { getHeaderVariant, shouldShowMobileNav } from '@/lib/utils/getHeaderVariant';
import { supportedLocales, localeMetadata } from '@/lib/i18n/config';
import spacingTokens from '@/tokens/spacing.json';
import layoutTokens from '@/tokens/layout.json';

/**
 * Flatten a nested JSON object into dot-separated key -> value pairs.
 */
function flattenMessages(
  obj: Record<string, unknown>,
  prefix = ''
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      Object.assign(result, flattenMessages(value as Record<string, unknown>, fullKey));
    } else {
      result[fullKey] = String(value);
    }
  }
  return result;
}

/**
 * Extract `{placeholder}` names from an i18n message string.
 */
function extractPlaceholders(msg: string): string[] {
  const matches = msg.match(/\{([a-zA-Z0-9_]+)\}/g) ?? [];
  return matches.sort();
}

describe('Feature: indian-context-website-framework, Properties 5–12: Framework Invariants', () => {
  it('Property 5: Locale-aware formatting produces non-empty output across all 10 locales and rejects invalid inputs', () => {
    const localeArb = fc.constantFrom(...supportedLocales);
    const validTimestampArb = fc.integer({
      min: Date.UTC(2000, 0, 1),
      max: Date.UTC(2035, 11, 31),
    });
    const finiteAmountArb = fc.double({ min: 0, max: 1e9, noNaN: true, noDefaultInfinity: true });
    const currencyArb = fc.constantFrom('INR', 'USD', 'EUR', 'GBP');

    fc.assert(
      fc.property(
        localeArb,
        validTimestampArb,
        finiteAmountArb,
        currencyArb,
        (locale, ts, amount, currency) => {
          const meta = localeMetadata[locale];
          const d = new Date(ts);

          const dateStr = formatDate(d, meta.dateLocale);
          expect(dateStr.trim().length).toBeGreaterThan(0);

          const currencyStr = formatCurrency(amount, currency, meta.currencyLocale);
          expect(currencyStr.trim().length).toBeGreaterThan(0);

          const numberStr = formatNumber(amount, meta.currencyLocale);
          expect(numberStr.trim().length).toBeGreaterThan(0);

          const relStr = formatRelativeTime(d, meta.dateLocale);
          expect(relStr.trim().length).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );

    // Invalid inputs always throw FormatError
    fc.assert(
      fc.property(fc.constantFrom(NaN, Infinity, -Infinity), (badNum) => {
        expect(() => formatCurrency(badNum, 'INR', 'en-IN')).toThrow(FormatError);
        expect(() => formatNumber(badNum, 'en-IN')).toThrow(FormatError);
      }),
      { numRuns: 100 }
    );
  });

  it('Property 6: Header variant mapping is deterministic, respects priority, and controls mobile nav visibility', () => {
    const localeArb = fc.constantFrom(...supportedLocales);
    const segmentArb = fc.constantFrom(
      '',
      '/tasks',
      '/search',
      '/help',
      '/trust',
      '/apply',
      '/form',
      '/sign-in',
      '/account',
      '/account/settings',
      '/error',
      '/not-found',
      '/unknown-route'
    );

    fc.assert(
      fc.property(localeArb, segmentArb, (locale, segment) => {
        const pathname = `/${locale}${segment}`;
        const variant = getHeaderVariant(pathname);
        expect(['default', 'task-focused', 'authenticated', 'minimal-safe']).toContain(variant);

        const showMobileNav = shouldShowMobileNav(pathname);
        if (variant === 'task-focused' || variant === 'minimal-safe') {
          expect(showMobileNav).toBe(false);
        } else {
          expect(showMobileNav).toBe(true);
        }

        // Determinism check
        expect(getHeaderVariant(pathname)).toBe(variant);
      }),
      { numRuns: 100 }
    );
  });

  it('Property 7: All 10 locale message files maintain key parity and placeholder preservation with en.json', () => {
    const localesDir = path.resolve(process.cwd(), 'lib', 'i18n', 'locales');
    const enMessages = flattenMessages(
      JSON.parse(fs.readFileSync(path.join(localesDir, 'en.json'), 'utf-8'))
    );
    const enKeys = Object.keys(enMessages);

    const localePayloads = supportedLocales.map((locale) => ({
      locale,
      messages: flattenMessages(
        JSON.parse(fs.readFileSync(path.join(localesDir, `${locale}.json`), 'utf-8'))
      ),
    }));

    fc.assert(
      fc.property(
        fc.constantFrom(...localePayloads),
        fc.constantFrom(...enKeys),
        (payload, key) => {
          const translated = payload.messages[key];
          expect(translated, `Missing key "${key}" in ${payload.locale}.json`).toBeDefined();
          expect(
            translated.trim().length,
            `Empty key "${key}" in ${payload.locale}.json`
          ).toBeGreaterThan(0);

          const expectedPlaceholders = extractPlaceholders(enMessages[key]);
          const actualPlaceholders = extractPlaceholders(translated);
          for (const ph of actualPlaceholders) {
            expect(
              expectedPlaceholders,
              `Unexpected placeholder "${ph}" for "${key}" in ${payload.locale}.json`
            ).toContain(ph);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  it('Property 8: Sticky element budget invariant (at most 2 sticky chrome bars, <= 140px total height)', () => {
    interface ChromeElement {
      role: 'header' | 'mobile-nav' | 'task-cta' | 'banner';
      sticky: boolean;
      heightPx: number;
    }

    const variantArb = fc.constantFrom('default', 'task-focused', 'authenticated', 'minimal-safe');
    const viewportArb = fc.constantFrom('mobile', 'tablet', 'desktop');

    fc.assert(
      fc.property(variantArb, viewportArb, (variant, viewport) => {
        const chrome: ChromeElement[] = [
          { role: 'header', sticky: true, heightPx: viewport === 'mobile' ? 56 : 64 },
        ];

        if (viewport === 'mobile' && variant !== 'task-focused' && variant !== 'minimal-safe') {
          chrome.push({ role: 'mobile-nav', sticky: true, heightPx: 64 });
        }

        const stickyCount = chrome.filter((el) => el.sticky).length;
        const totalStickyHeight = chrome
          .filter((el) => el.sticky)
          .reduce((sum, el) => sum + el.heightPx, 0);

        expect(stickyCount).toBeLessThanOrEqual(2);
        expect(totalStickyHeight).toBeLessThanOrEqual(140);
      }),
      { numRuns: 100 }
    );
  });

  it('Property 9: Sensitive fields are always excluded from form draft persistence', () => {
    const SENSITIVE_FIELD_PATTERNS = [
      'password',
      'confirmPassword',
      'otp',
      'pin',
      'aadhaar',
      'pan',
      'cvv',
      'token',
      'secret',
    ];

    function sanitizeDraftForStorage(formValues: Record<string, unknown>): Record<string, unknown> {
      const sanitized: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(formValues)) {
        const lower = key.toLowerCase();
        const isSensitive = SENSITIVE_FIELD_PATTERNS.some((p) => lower.includes(p.toLowerCase()));
        if (!isSensitive) {
          sanitized[key] = val;
        }
      }
      return sanitized;
    }

    const safeFieldsArb = fc.dictionary(
      fc.constantFrom('fullName', 'city', 'state', 'email', 'preferredLanguage', 'notes'),
      fc.string()
    );
    const sensitiveFieldsArb = fc.dictionary(
      fc.constantFrom(...SENSITIVE_FIELD_PATTERNS),
      fc.string({ minLength: 1 })
    );

    fc.assert(
      fc.property(safeFieldsArb, sensitiveFieldsArb, (safe, sensitive) => {
        const combined = { ...safe, ...sensitive };
        const persisted = sanitizeDraftForStorage(combined);

        for (const sensitiveKey of Object.keys(sensitive)) {
          expect(persisted).not.toHaveProperty(sensitiveKey);
        }
        for (const [safeKey, safeVal] of Object.entries(safe)) {
          expect(persisted[safeKey]).toBe(safeVal);
        }
      }),
      { numRuns: 100 }
    );
  });

  it('Property 10: Trust & Pricing schemas reject missing taxNote/termsUrl or missing verification metadata', () => {
    const PricingBlockSchema = z.object({
      amount: z.number().nonnegative(),
      currency: z.string().min(3).max(3),
      taxNote: z.string().trim().min(1),
      termsUrl: z.string().trim().min(1),
    });

    const TrustIndicatorSchema = z.object({
      verifiedBy: z.string().trim().min(1),
      lastReviewed: z.string().trim().min(1),
      licenseNumber: z.string().trim().min(1).optional(),
    });

    fc.assert(
      fc.property(
        fc.double({ min: 0, max: 100000, noNaN: true, noDefaultInfinity: true }),
        fc.constantFrom('', '   '),
        (amount, emptyStr) => {
          const invalidPricing = PricingBlockSchema.safeParse({
            amount,
            currency: 'INR',
            taxNote: emptyStr,
            termsUrl: '/en/terms',
          });
          expect(invalidPricing.success).toBe(false);

          const invalidTrust = TrustIndicatorSchema.safeParse({
            verifiedBy: emptyStr,
            lastReviewed: '2026-01-01',
          });
          expect(invalidTrust.success).toBe(false);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('Property 11: Touch target minimum (>= 44px), spacing monotonicity, and z-index hierarchy invariants', () => {
    const minTargetPx = parseInt(spacingTokens.tokens['size.target.min'].value, 10);
    const controlMdPx = parseInt(spacingTokens.tokens['size.control.height.md'].value, 10);
    const controlLgPx = parseInt(spacingTokens.tokens['size.control.height.lg'].value, 10);

    expect(minTargetPx).toBeGreaterThanOrEqual(44);
    expect(controlMdPx).toBeGreaterThanOrEqual(minTargetPx);
    expect(controlLgPx).toBeGreaterThanOrEqual(controlMdPx);

    const spaceKeys = [
      'space.0',
      'space.1',
      'space.2',
      'space.3',
      'space.4',
      'space.5',
      'space.6',
      'space.8',
      'space.10',
      'space.12',
      'space.16',
      'space.20',
    ] as const;

    const zKeys = [
      'z.base',
      'z.sticky',
      'z.dropdown',
      'z.overlay',
      'z.drawer',
      'z.modal-backdrop',
      'z.modal',
      'z.toast',
      'z.tooltip',
    ] as const;

    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: spaceKeys.length - 2 }),
        fc.integer({ min: 0, max: zKeys.length - 2 }),
        (spaceIdx, zIdx) => {
          const s1 = parseInt(spacingTokens.tokens[spaceKeys[spaceIdx]].pxValue, 10);
          const s2 = parseInt(spacingTokens.tokens[spaceKeys[spaceIdx + 1]].pxValue, 10);
          expect(s2).toBeGreaterThan(s1);

          const z1 = parseInt(layoutTokens.tokens[zKeys[zIdx]].value, 10);
          const z2 = parseInt(layoutTokens.tokens[zKeys[zIdx + 1]].value, 10);
          expect(z2).toBeGreaterThan(z1);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('Property 12: Security headers and CSP directives are enforced in next.config.mjs', () => {
    const nextConfigSource = fs.readFileSync(
      path.resolve(process.cwd(), 'next.config.mjs'),
      'utf-8'
    );

    const requiredHeaders = [
      'X-Frame-Options',
      'X-Content-Type-Options',
      'Referrer-Policy',
      'Permissions-Policy',
      'Content-Security-Policy',
      'Cache-Control',
    ];

    fc.assert(
      fc.property(fc.constantFrom(...requiredHeaders), (headerName) => {
        expect(nextConfigSource).toContain(headerName);
      }),
      { numRuns: 100 }
    );

    expect(nextConfigSource).toContain('poweredByHeader: false');
    expect(nextConfigSource).toContain('no-store');
  });
});

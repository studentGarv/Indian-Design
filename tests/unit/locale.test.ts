import { describe, it, expect } from 'vitest';
import { extractLocaleFromPathname, negotiateLocale, SUPPORTED_LOCALES } from '@/lib/utils/locale';

describe('extractLocaleFromPathname', () => {
  describe('valid supported locales', () => {
    it('should extract "hi" from /hi/about', () => {
      expect(extractLocaleFromPathname('/hi/about')).toBe('hi');
    });

    it('should extract "en" from /en/tasks', () => {
      expect(extractLocaleFromPathname('/en/tasks')).toBe('en');
    });

    it('should extract "ta" from /ta/help', () => {
      expect(extractLocaleFromPathname('/ta/help')).toBe('ta');
    });

    it('should extract "te" from /te/search', () => {
      expect(extractLocaleFromPathname('/te/search')).toBe('te');
    });

    it('should extract "bn" from /bn/account', () => {
      expect(extractLocaleFromPathname('/bn/account')).toBe('bn');
    });

    it('should extract "gu" from /gu/trust', () => {
      expect(extractLocaleFromPathname('/gu/trust')).toBe('gu');
    });

    it('should extract "kn" from /kn/sign-in', () => {
      expect(extractLocaleFromPathname('/kn/sign-in')).toBe('kn');
    });

    it('should extract "ml" from /ml/recover-access', () => {
      expect(extractLocaleFromPathname('/ml/recover-access')).toBe('ml');
    });

    it('should extract "pa" from /pa/tasks/apply', () => {
      expect(extractLocaleFromPathname('/pa/tasks/apply')).toBe('pa');
    });

    it('should extract "or" from /or/help/article', () => {
      expect(extractLocaleFromPathname('/or/help/article')).toBe('or');
    });

    it('should extract locale from paths with multiple segments', () => {
      expect(extractLocaleFromPathname('/hi/tasks/apply/step-1')).toBe('hi');
      expect(extractLocaleFromPathname('/en/account/privacy/data')).toBe('en');
    });

    it('should extract locale from paths with query parameters', () => {
      expect(extractLocaleFromPathname('/ta/search?q=test')).toBe('ta');
    });
  });

  describe('paths without locale', () => {
    it('should return null for /about (no locale)', () => {
      expect(extractLocaleFromPathname('/about')).toBeNull();
    });

    it('should return null for /tasks', () => {
      expect(extractLocaleFromPathname('/tasks')).toBeNull();
    });

    it('should return null for /help/article', () => {
      expect(extractLocaleFromPathname('/help/article')).toBeNull();
    });

    it('should return null for empty string', () => {
      expect(extractLocaleFromPathname('')).toBeNull();
    });

    it('should return null for root path "/"', () => {
      expect(extractLocaleFromPathname('/')).toBeNull();
    });
  });

  describe('unsupported locales', () => {
    it('should return null for /fr/about (French not supported)', () => {
      expect(extractLocaleFromPathname('/fr/about')).toBeNull();
    });

    it('should return null for /es/tasks (Spanish not supported)', () => {
      expect(extractLocaleFromPathname('/es/tasks')).toBeNull();
    });

    it('should return null for /de/help (German not supported)', () => {
      expect(extractLocaleFromPathname('/de/help')).toBeNull();
    });

    it('should return null for /zh/search (Chinese not supported)', () => {
      expect(extractLocaleFromPathname('/zh/search')).toBeNull();
    });

    it('should return null for /ar/account (Arabic not supported)', () => {
      expect(extractLocaleFromPathname('/ar/account')).toBeNull();
    });
  });

  describe('edge cases', () => {
    it('should return null for paths starting with locale-like but longer strings', () => {
      expect(extractLocaleFromPathname('/hindi/about')).toBeNull();
      expect(extractLocaleFromPathname('/english/tasks')).toBeNull();
    });

    it('should return null for paths with locale in non-first position', () => {
      expect(extractLocaleFromPathname('/tasks/hi/apply')).toBeNull();
      expect(extractLocaleFromPathname('/account/en/settings')).toBeNull();
    });

    it('should handle paths without leading slash gracefully', () => {
      expect(extractLocaleFromPathname('hi/about')).toBe('hi');
      expect(extractLocaleFromPathname('en/tasks')).toBe('en');
    });

    it('should return null for paths with only locale and trailing slash', () => {
      expect(extractLocaleFromPathname('/hi/')).toBe('hi');
      expect(extractLocaleFromPathname('/en/')).toBe('en');
    });
  });

  describe('SUPPORTED_LOCALES constant', () => {
    it('should contain exactly 10 locales', () => {
      expect(SUPPORTED_LOCALES).toHaveLength(10);
    });

    it('should contain all required locales', () => {
      const requiredLocales = ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or'];
      requiredLocales.forEach((locale) => {
        expect(SUPPORTED_LOCALES).toContain(locale);
      });
    });
  });
});

describe('negotiateLocale', () => {
  const supportedLocales = ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or'];

  describe('basic locale matching', () => {
    it('should return "hi" for "hi-IN,en;q=0.9"', () => {
      expect(negotiateLocale('hi-IN,en;q=0.9', supportedLocales)).toBe('hi');
    });

    it('should return "en" for "en-US,hi;q=0.8"', () => {
      expect(negotiateLocale('en-US,hi;q=0.8', supportedLocales)).toBe('en');
    });

    it('should return "ta" for "ta-IN"', () => {
      expect(negotiateLocale('ta-IN', supportedLocales)).toBe('ta');
    });

    it('should return "hi" for "hi"', () => {
      expect(negotiateLocale('hi', supportedLocales)).toBe('hi');
    });
  });

  describe('quality value prioritization', () => {
    it('should return "hi" when hi has higher quality (hi;q=0.9,en;q=0.8)', () => {
      expect(negotiateLocale('en;q=0.8,hi;q=0.9', supportedLocales)).toBe('hi');
    });

    it('should return "en" when en has higher quality (en;q=0.9,hi;q=0.8)', () => {
      expect(negotiateLocale('en;q=0.9,hi;q=0.8', supportedLocales)).toBe('en');
    });

    it('should return "ta" for highest quality (hi;q=0.7,en;q=0.8,ta;q=0.9)', () => {
      expect(negotiateLocale('hi;q=0.7,en;q=0.8,ta;q=0.9', supportedLocales)).toBe('ta');
    });

    it('should treat default quality as 1.0 (hi,en;q=0.9)', () => {
      expect(negotiateLocale('hi,en;q=0.9', supportedLocales)).toBe('hi');
    });

    it('should return first match when qualities are equal', () => {
      expect(negotiateLocale('en;q=0.9,hi;q=0.9', supportedLocales)).toBe('en');
    });
  });

  describe('region code handling', () => {
    it('should match "hi" from "hi-IN"', () => {
      expect(negotiateLocale('hi-IN', supportedLocales)).toBe('hi');
    });

    it('should match "en" from "en-US"', () => {
      expect(negotiateLocale('en-US', supportedLocales)).toBe('en');
    });

    it('should match "ta" from "ta-LK"', () => {
      expect(negotiateLocale('ta-LK', supportedLocales)).toBe('ta');
    });

    it('should match "bn" from "bn-BD"', () => {
      expect(negotiateLocale('bn-BD', supportedLocales)).toBe('bn');
    });

    it('should handle mixed region codes (hi-IN,en-US;q=0.9)', () => {
      expect(negotiateLocale('hi-IN,en-US;q=0.9', supportedLocales)).toBe('hi');
    });
  });

  describe('no match scenarios', () => {
    it('should return null for "fr-FR" (unsupported language)', () => {
      expect(negotiateLocale('fr-FR', supportedLocales)).toBeNull();
    });

    it('should return null for "es,de,fr" (all unsupported)', () => {
      expect(negotiateLocale('es,de,fr', supportedLocales)).toBeNull();
    });

    it('should return null for null header value', () => {
      expect(negotiateLocale(null, supportedLocales)).toBeNull();
    });

    it('should return null for empty string', () => {
      expect(negotiateLocale('', supportedLocales)).toBeNull();
    });

    it('should return null for whitespace-only string', () => {
      expect(negotiateLocale('   ', supportedLocales)).toBeNull();
    });
  });

  describe('complex Accept-Language headers', () => {
    it('should handle multiple locales with mixed quality values', () => {
      expect(negotiateLocale('fr-FR,hi-IN;q=0.9,en-US;q=0.8,ta;q=0.7', supportedLocales)).toBe(
        'hi'
      );
    });

    it('should skip unsupported locales and return first supported match', () => {
      expect(negotiateLocale('fr;q=1.0,de;q=0.9,hi;q=0.8,en;q=0.7', supportedLocales)).toBe('hi');
    });

    it('should handle header with spaces around values', () => {
      expect(negotiateLocale('hi-IN , en ; q=0.9 , ta ; q=0.8', supportedLocales)).toBe('hi');
    });

    it('should handle quality values with varying decimal places', () => {
      expect(negotiateLocale('en;q=0.9,hi;q=0.95,ta;q=0.8', supportedLocales)).toBe('hi');
    });
  });

  describe('edge cases', () => {
    it('should handle quality value of 0 (en;q=0,hi;q=0.5)', () => {
      expect(negotiateLocale('en;q=0,hi;q=0.5', supportedLocales)).toBe('hi');
    });

    it('should handle quality value of 1 explicitly (hi;q=1,en;q=0.9)', () => {
      expect(negotiateLocale('hi;q=1,en;q=0.9', supportedLocales)).toBe('hi');
    });

    it('should handle malformed quality values by ignoring them', () => {
      expect(negotiateLocale('hi;q=invalid,en', supportedLocales)).toBe('en');
    });

    it('should handle quality values out of range (>1)', () => {
      expect(negotiateLocale('hi;q=1.5,en', supportedLocales)).toBe('en');
    });

    it('should handle quality values out of range (<0)', () => {
      expect(negotiateLocale('hi;q=-0.5,en', supportedLocales)).toBe('en');
    });

    it('should handle empty locale entries (,,hi)', () => {
      expect(negotiateLocale(',,hi', supportedLocales)).toBe('hi');
    });

    it('should handle locale with multiple dashes (zh-Hans-CN)', () => {
      expect(negotiateLocale('zh-Hans-CN,en', supportedLocales)).toBe('en');
    });

    it('should be case-insensitive for locale codes', () => {
      expect(negotiateLocale('HI-IN,EN;q=0.9', supportedLocales)).toBe('hi');
    });
  });

  describe('integration with SUPPORTED_LOCALES', () => {
    it('should work with actual SUPPORTED_LOCALES constant', () => {
      expect(negotiateLocale('hi-IN,en;q=0.9', SUPPORTED_LOCALES as unknown as string[])).toBe(
        'hi'
      );
    });

    it('should return null when no supported locale matches', () => {
      expect(negotiateLocale('fr-FR,de-DE', SUPPORTED_LOCALES as unknown as string[])).toBeNull();
    });

    it('should prioritize correctly across all 10 supported locales', () => {
      const header =
        'or;q=0.1,pa;q=0.2,ml;q=0.3,kn;q=0.4,gu;q=0.5,bn;q=0.6,te;q=0.7,ta;q=0.8,hi;q=0.9,en;q=1.0';
      expect(negotiateLocale(header, SUPPORTED_LOCALES as unknown as string[])).toBe('en');
    });
  });

  describe('verification test cases from task description', () => {
    it('should return "hi" for "hi-IN,en;q=0.9" with supportedLocales', () => {
      expect(negotiateLocale('hi-IN,en;q=0.9', supportedLocales)).toBe('hi');
    });

    it('should return null for "fr-FR" with supportedLocales (no match)', () => {
      expect(negotiateLocale('fr-FR', supportedLocales)).toBeNull();
    });
  });
});

/**
 * Tests for i18n configuration and locale message files
 */

import { describe, it, expect } from 'vitest';
import {
  supportedLocales,
  defaultLocale,
  localeMetadata,
  isSupportedLocale,
  type SupportedLocale,
} from '../../lib/i18n/config';
import en from '../../lib/i18n/locales/en.json';
import hi from '../../lib/i18n/locales/hi.json';
import ta from '../../lib/i18n/locales/ta.json';
import te from '../../lib/i18n/locales/te.json';
import bn from '../../lib/i18n/locales/bn.json';
import gu from '../../lib/i18n/locales/gu.json';
import kn from '../../lib/i18n/locales/kn.json';
import ml from '../../lib/i18n/locales/ml.json';
import pa from '../../lib/i18n/locales/pa.json';
import or from '../../lib/i18n/locales/or.json';

const localeFiles = { en, hi, ta, te, bn, gu, kn, ml, pa, or };

describe('i18n configuration', () => {
  it('exports all 10 supported locales', () => {
    expect(supportedLocales).toHaveLength(10);
    expect(supportedLocales).toEqual(['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or']);
  });

  it('sets default locale to en', () => {
    expect(defaultLocale).toBe('en');
  });

  it('provides metadata for all supported locales', () => {
    supportedLocales.forEach((locale) => {
      expect(localeMetadata[locale]).toBeDefined();
      expect(localeMetadata[locale].name).toBeTruthy();
      expect(localeMetadata[locale].nativeName).toBeTruthy();
      expect(localeMetadata[locale].direction).toBe('ltr');
      expect(localeMetadata[locale].fontSubset).toBeTruthy();
      expect(localeMetadata[locale].dateLocale).toBeTruthy();
      expect(localeMetadata[locale].currencyLocale).toBeTruthy();
    });
  });

  it('validates locale codes correctly', () => {
    expect(isSupportedLocale('en')).toBe(true);
    expect(isSupportedLocale('hi')).toBe(true);
    expect(isSupportedLocale('fr')).toBe(false);
    expect(isSupportedLocale('')).toBe(false);
  });
});

describe('locale message files', () => {
  const requiredNamespaces = ['common', 'nav', 'forms', 'errors', 'trust', 'help'];

  supportedLocales.forEach((locale) => {
    describe(`${locale} locale`, () => {
      const messages = localeFiles[locale];

      it('contains all required namespaces', () => {
        requiredNamespaces.forEach((namespace) => {
          expect(messages).toHaveProperty(namespace);
        });
      });

      it('has identical key structure to English', () => {
        // All locales should have the same keys as English
        const checkKeys = (obj1: any, obj2: any, path = '') => {
          const keys1 = Object.keys(obj1).sort();
          const keys2 = Object.keys(obj2).sort();

          expect(keys2).toEqual(keys1);

          keys1.forEach((key) => {
            const currentPath = path ? `${path}.${key}` : key;
            if (typeof obj1[key] === 'object' && obj1[key] !== null) {
              checkKeys(obj1[key], obj2[key], currentPath);
            }
          });
        };

        checkKeys(en, messages);
      });

      if (locale === 'en') {
        it('has meaningful English values', () => {
          // Verify English file has real translations, not placeholders
          expect(messages.common.siteName).toBe('Indian Context Website');
          expect(messages.nav.home).toBe('Home');
          expect(messages.forms.fieldRequired).toBe('This field is required');
        });
      } else {
        it('has placeholder values for non-English locales', () => {
          // Non-English locales should have placeholder format
          const languageName = localeMetadata[locale].name.toLowerCase();

          // Check a few sample keys for placeholder format
          expect(messages.common.siteName).toContain(languageName);
          expect(messages.common.siteName).toContain('common');
          expect(messages.nav.home).toContain(languageName);
          expect(messages.nav.home).toContain('nav');
        });
      }
    });
  });
});

describe('namespace structure', () => {
  it('common namespace contains essential shared strings', () => {
    expect(en.common).toHaveProperty('loading');
    expect(en.common).toHaveProperty('error');
    expect(en.common).toHaveProperty('retry');
    expect(en.common).toHaveProperty('save');
    expect(en.common).toHaveProperty('cancel');
  });

  it('nav namespace contains navigation labels', () => {
    expect(en.nav).toHaveProperty('home');
    expect(en.nav).toHaveProperty('tasks');
    expect(en.nav).toHaveProperty('search');
    expect(en.nav).toHaveProperty('help');
    expect(en.nav).toHaveProperty('account');
    expect(en.nav).toHaveProperty('skipToContent');
  });

  it('forms namespace contains form validation messages', () => {
    expect(en.forms).toHaveProperty('fieldRequired');
    expect(en.forms).toHaveProperty('fieldInvalid');
    expect(en.forms).toHaveProperty('emailInvalid');
    expect(en.forms).toHaveProperty('passwordTooShort');
    expect(en.forms).toHaveProperty('showPassword');
    expect(en.forms).toHaveProperty('hidePassword');
  });

  it('errors namespace contains error messages', () => {
    expect(en.errors).toHaveProperty('notFound');
    expect(en.errors).toHaveProperty('serverError');
    expect(en.errors).toHaveProperty('networkError');
    expect(en.errors).toHaveProperty('unauthorized');
    expect(en.errors).toHaveProperty('tryAgain');
  });

  it('trust namespace contains trust indicator labels', () => {
    expect(en.trust).toHaveProperty('verifiedBy');
    expect(en.trust).toHaveProperty('lastReviewed');
    expect(en.trust).toHaveProperty('regulatoryBody');
    expect(en.trust).toHaveProperty('contactUs');
    expect(en.trust).toHaveProperty('privacyPolicy');
  });

  it('help namespace contains help center labels', () => {
    expect(en.help).toHaveProperty('searchHelp');
    expect(en.help).toHaveProperty('noResults');
    expect(en.help).toHaveProperty('popularTopics');
    expect(en.help).toHaveProperty('contactSupport');
    expect(en.help).toHaveProperty('faqTitle');
  });
});

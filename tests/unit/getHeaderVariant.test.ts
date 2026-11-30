/**
 * Tests for getHeaderVariant route resolver
 */
import { describe, it, expect } from 'vitest';
import {
  getHeaderVariant,
  shouldShowMobileNav,
  shouldShowLanguageSelector,
} from '@/lib/utils/getHeaderVariant';

describe('getHeaderVariant', () => {
  describe('default variant', () => {
    it('should return default for homepage', () => {
      expect(getHeaderVariant('/en')).toBe('default');
      expect(getHeaderVariant('/en/')).toBe('default');
      expect(getHeaderVariant('/hi')).toBe('default');
      expect(getHeaderVariant('/ta/')).toBe('default');
    });

    it('should return default for tasks route', () => {
      expect(getHeaderVariant('/en/tasks')).toBe('default');
      expect(getHeaderVariant('/hi/tasks/list')).toBe('default');
    });

    it('should return default for search route', () => {
      expect(getHeaderVariant('/en/search')).toBe('default');
      expect(getHeaderVariant('/ta/search?q=test')).toBe('default');
    });

    it('should return default for help route', () => {
      expect(getHeaderVariant('/en/help')).toBe('default');
      expect(getHeaderVariant('/hi/help/article/123')).toBe('default');
    });

    it('should return default for trust route', () => {
      expect(getHeaderVariant('/en/trust')).toBe('default');
      expect(getHeaderVariant('/hi/trust/verify')).toBe('default');
    });

    it('should return default for content routes', () => {
      expect(getHeaderVariant('/en/content/page')).toBe('default');
      expect(getHeaderVariant('/ta/about')).toBe('default');
      expect(getHeaderVariant('/hi/about/team')).toBe('default');
    });

    it('should return default for unknown routes', () => {
      expect(getHeaderVariant('/en/unknown')).toBe('default');
      expect(getHeaderVariant('/hi/random-page')).toBe('default');
    });
  });

  describe('task-focused variant', () => {
    it('should return task-focused for application forms', () => {
      expect(getHeaderVariant('/en/apply')).toBe('task-focused');
      expect(getHeaderVariant('/hi/apply/step-2')).toBe('task-focused');
    });

    it('should return task-focused for generic forms', () => {
      expect(getHeaderVariant('/en/form/new')).toBe('task-focused');
      expect(getHeaderVariant('/ta/form/edit/123')).toBe('task-focused');
    });

    it('should return task-focused for sign-in flow', () => {
      expect(getHeaderVariant('/en/sign-in')).toBe('task-focused');
      expect(getHeaderVariant('/hi/sign-up')).toBe('task-focused');
    });

    it('should return task-focused for password recovery', () => {
      expect(getHeaderVariant('/en/recover-access')).toBe('task-focused');
      expect(getHeaderVariant('/hi/reset-password')).toBe('task-focused');
    });

    it('should return task-focused for verification flows', () => {
      expect(getHeaderVariant('/en/verify')).toBe('task-focused');
      expect(getHeaderVariant('/ta/verify/email')).toBe('task-focused');
    });

    it('should return task-focused for checkout flows', () => {
      expect(getHeaderVariant('/en/checkout')).toBe('task-focused');
      expect(getHeaderVariant('/hi/payment')).toBe('task-focused');
      expect(getHeaderVariant('/en/payment/confirm')).toBe('task-focused');
    });
  });

  describe('authenticated variant', () => {
    it('should return authenticated for account routes', () => {
      expect(getHeaderVariant('/en/account')).toBe('authenticated');
      expect(getHeaderVariant('/hi/account/settings')).toBe('authenticated');
      expect(getHeaderVariant('/ta/account/security')).toBe('authenticated');
    });

    it('should return authenticated for profile routes', () => {
      expect(getHeaderVariant('/en/profile')).toBe('authenticated');
      expect(getHeaderVariant('/hi/profile/edit')).toBe('authenticated');
    });

    it('should return authenticated for dashboard routes', () => {
      expect(getHeaderVariant('/en/dashboard')).toBe('authenticated');
      expect(getHeaderVariant('/ta/dashboard/overview')).toBe('authenticated');
    });

    it('should return authenticated for history routes', () => {
      expect(getHeaderVariant('/en/history')).toBe('authenticated');
      expect(getHeaderVariant('/hi/applications')).toBe('authenticated');
      expect(getHeaderVariant('/ta/documents')).toBe('authenticated');
    });
  });

  describe('minimal-safe variant', () => {
    it('should return minimal-safe for error routes', () => {
      expect(getHeaderVariant('/en/error')).toBe('minimal-safe');
      expect(getHeaderVariant('/hi/error/500')).toBe('minimal-safe');
    });

    it('should return minimal-safe for 404 routes', () => {
      expect(getHeaderVariant('/en/not-found')).toBe('minimal-safe');
      expect(getHeaderVariant('/hi/404')).toBe('minimal-safe');
    });

    it('should return minimal-safe for server error routes', () => {
      expect(getHeaderVariant('/en/500')).toBe('minimal-safe');
    });

    it('should return minimal-safe for maintenance routes', () => {
      expect(getHeaderVariant('/en/maintenance')).toBe('minimal-safe');
      expect(getHeaderVariant('/hi/offline')).toBe('minimal-safe');
    });
  });

  describe('edge cases', () => {
    it('should handle paths with trailing slashes', () => {
      expect(getHeaderVariant('/en/tasks/')).toBe('default');
      expect(getHeaderVariant('/en/account/')).toBe('authenticated');
      expect(getHeaderVariant('/en/apply/')).toBe('task-focused');
    });

    it('should handle paths with query parameters', () => {
      expect(getHeaderVariant('/en/search?q=test')).toBe('default');
      expect(getHeaderVariant('/en/apply?step=2')).toBe('task-focused');
    });

    it('should handle paths with fragments', () => {
      expect(getHeaderVariant('/en/help#section')).toBe('default');
      expect(getHeaderVariant('/en/account#settings')).toBe('authenticated');
    });

    it('should handle case insensitivity', () => {
      expect(getHeaderVariant('/EN/TASKS')).toBe('default');
      expect(getHeaderVariant('/Hi/Account')).toBe('authenticated');
    });

    it('should handle deeply nested routes', () => {
      expect(getHeaderVariant('/en/account/settings/security/2fa')).toBe('authenticated');
      expect(getHeaderVariant('/hi/apply/step-1/section-2')).toBe('task-focused');
    });

    it('should handle whitespace', () => {
      expect(getHeaderVariant(' /en/tasks ')).toBe('default');
    });
  });

  describe('all supported locales', () => {
    const locales = ['en', 'hi', 'ta', 'te', 'bn', 'gu', 'kn', 'ml', 'pa', 'or'];

    it('should work with all locale codes', () => {
      locales.forEach((locale) => {
        expect(getHeaderVariant(`/${locale}`)).toBe('default');
        expect(getHeaderVariant(`/${locale}/account`)).toBe('authenticated');
        expect(getHeaderVariant(`/${locale}/apply`)).toBe('task-focused');
        expect(getHeaderVariant(`/${locale}/error`)).toBe('minimal-safe');
      });
    });
  });
});

describe('shouldShowMobileNav', () => {
  it('should show mobile nav for default variant', () => {
    expect(shouldShowMobileNav('/en')).toBe(true);
    expect(shouldShowMobileNav('/hi/tasks')).toBe(true);
    expect(shouldShowMobileNav('/ta/help')).toBe(true);
  });

  it('should show mobile nav for authenticated variant', () => {
    expect(shouldShowMobileNav('/en/account')).toBe(true);
    expect(shouldShowMobileNav('/hi/dashboard')).toBe(true);
  });

  it('should NOT show mobile nav for task-focused variant', () => {
    expect(shouldShowMobileNav('/en/apply')).toBe(false);
    expect(shouldShowMobileNav('/hi/sign-in')).toBe(false);
    expect(shouldShowMobileNav('/ta/form')).toBe(false);
  });

  it('should NOT show mobile nav for minimal-safe variant', () => {
    expect(shouldShowMobileNav('/en/error')).toBe(false);
    expect(shouldShowMobileNav('/hi/404')).toBe(false);
    expect(shouldShowMobileNav('/ta/not-found')).toBe(false);
  });
});

describe('shouldShowLanguageSelector', () => {
  it('should show language selector for all variants', () => {
    expect(shouldShowLanguageSelector('/en')).toBe(true);
    expect(shouldShowLanguageSelector('/hi/account')).toBe(true);
    expect(shouldShowLanguageSelector('/ta/apply')).toBe(true);
    expect(shouldShowLanguageSelector('/en/error')).toBe(true);
  });

  it('should show language selector on all routes', () => {
    const routes = ['/en', '/hi/tasks', '/ta/account', '/te/apply', '/bn/error', '/gu/not-found'];

    routes.forEach((route) => {
      expect(shouldShowLanguageSelector(route)).toBe(true);
    });
  });
});

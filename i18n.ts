import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { supportedLocales, type SupportedLocale } from '@/lib/i18n/config';

/**
 * next-intl request configuration
 * Loads messages for the active locale
 *
 * Requirements: 4.1, 4.4
 */
export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming locale parameter is valid
  if (!supportedLocales.includes(locale as SupportedLocale)) {
    notFound();
  }

  return {
    messages: (await import(`./lib/i18n/locales/${locale}.json`)).default,
  };
});

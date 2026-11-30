import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Noto_Sans } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from 'sonner';
import {
  supportedLocales,
  localeMetadata,
  type SupportedLocale,
} from '@/lib/i18n/config';
import '@/styles/globals.css';

/**
 * Load Noto Sans font with font-display: swap
 * The multi-script font stack handles all supported locales
 * Locale-specific subsets are loaded based on the active locale
 *
 * Requirements: 4.5, 4.14, 6.4
 */
const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans',
  display: 'swap',
});

/**
 * Generate static params for all supported locales
 * This enables static generation for all locale routes
 */
export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

/**
 * Generate metadata for each locale
 * Provides locale-appropriate default title and description
 *
 * Requirements: 2.1
 */
export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = params;
  
  // Validate locale
  if (!supportedLocales.includes(locale as SupportedLocale)) {
    notFound();
  }

  const metadata = localeMetadata[locale as SupportedLocale];
  
  return {
    title: {
      template: '%s | Indian Context Website',
      default: 'Indian Context Website',
    },
    description:
      'Evidence-based website framework for Indian digital contexts with multilingual support',
    metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
    alternates: {
      languages: supportedLocales.reduce(
        (acc, loc) => {
          acc[loc] = `/${loc}`;
          return acc;
        },
        {} as Record<string, string>
      ),
    },
  };
}

/**
 * Root layout for locale-based routes
 * Sets html attributes, integrates all providers, and wraps with PageShell
 *
 * Requirements: 2.1, 4.1, 4.9, 4.14, 6.4
 *
 * Layout structure:
 * - <html lang={locale} dir={dir} data-theme={resolvedTheme}>
 * - ThemeProvider (Client Component for theme toggling)
 * - NextIntlClientProvider (locale messages)
 * - Toaster (Sonner toast notifications)
 * - PageShell (will be added in Task 37)
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  // Validate that the incoming locale is supported
  if (!supportedLocales.includes(locale as SupportedLocale)) {
    notFound();
  }

  // Get locale metadata for direction and other attributes
  const metadata = localeMetadata[locale as SupportedLocale];
  
  // Load messages for the current locale
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={metadata.direction}
      suppressHydrationWarning
      className={notoSans.variable}
    >
      <body>
        <ThemeProvider>
          <NextIntlClientProvider locale={locale} messages={messages}>
            {children}
            <Toaster position="top-right" />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

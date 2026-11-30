import type { MetadataRoute } from 'next';
import { supportedLocales } from '@/lib/i18n/config';

const PUBLIC_PATHS = [
  '',
  '/tasks',
  '/tasks/citizen-service-registration',
  '/tasks/verify-certificate',
  '/tasks/renew-permit',
  '/search',
  '/help',
  '/help/prepare-documents',
  '/help/language-switching',
  '/help/recover-account-access',
  '/trust',
  '/about',
  '/fee-schedule',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://example.in';
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of supportedLocales) {
    for (const routePath of PUBLIC_PATHS) {
      entries.push({
        url: `${baseUrl}/${locale}${routePath}`,
        lastModified,
        changeFrequency: routePath === '' ? 'daily' : 'weekly',
        priority: routePath === '' ? 1.0 : 0.8,
      });
    }
  }

  return entries;
}

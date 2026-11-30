import type { MetadataRoute } from 'next';
import { supportedLocales } from '@/lib/i18n/config';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://example.in';

  const disallowedAccountRoutes = supportedLocales.flatMap((locale) => [
    `/${locale}/account/`,
    `/${locale}/sign-in`,
    `/${locale}/recover-access`,
  ]);

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        disallow: ['/api/', ...disallowedAccountRoutes],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('errors');
  return {
    title: t('notFound'),
    description: t('notFoundDescription'),
  };
}

export default async function LocaleNotFound() {
  const locale = await getLocale();
  const t = await getTranslations('errors');
  const tNav = await getTranslations('nav');

  return (
    <main
      id="main-content"
      className="mx-auto max-w-3xl px-4 py-12 text-content-primary"
      data-header-variant="minimal-safe"
    >
      <section
        aria-labelledby="not-found-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6 shadow-sm"
      >
        <h1 id="not-found-heading" className="text-2xl font-bold text-content-primary">
          {t('notFound')}
        </h1>
        <p className="mt-3 text-base text-content-secondary">
          {t('notFoundDescription')}
        </p>

        <nav aria-label="Suggested pages" className="mt-6">
          <h2 className="text-base font-semibold text-content-primary">
            Where would you like to go?
          </h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            <li>
              <Link
                href={`/${locale}`}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-5 py-2.5 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover"
              >
                {t('goHome')}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/tasks`}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-5 py-2.5 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
              >
                {tNav('tasks')}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/search`}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-default bg-bg-surface px-5 py-2.5 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
              >
                {tNav('search')}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="mt-8 rounded-md border border-border-default bg-bg-surface-subtle p-4">
          <h2 className="text-base font-semibold text-content-primary">
            {t('contactSupport')}
          </h2>
          <p className="mt-1 text-sm text-content-secondary">
            Need help finding a service or form? Visit our Help Center or reach support directly.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/help`}
              className="inline-flex min-h-11 items-center text-sm font-medium text-link underline"
            >
              {tNav('help')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale || 'en';
  const t = useTranslations('errors');

  useEffect(() => {
    // Error boundary captures error digest without exposing sensitive stack traces
    if (error?.digest) {
      console.error('Route error digest:', error.digest);
    }
  }, [error]);

  return (
    <main
      id="main-content"
      className="mx-auto max-w-3xl px-4 py-12 text-content-primary"
      data-header-variant="minimal-safe"
    >
      <section
        aria-labelledby="error-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6 shadow-sm"
      >
        <h1 id="error-heading" className="text-2xl font-bold text-content-primary">
          {t('serverError')}
        </h1>
        <p className="mt-3 text-base text-content-secondary">
          {t('serverErrorDescription')}
        </p>
        {error?.digest ? (
          <p className="mt-2 text-sm text-content-secondary">
            Reference ID: <span className="font-mono">{error.digest}</span>
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-5 py-2.5 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none"
          >
            {t('tryAgain')}
          </button>
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-5 py-2.5 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
          >
            {t('goHome')}
          </Link>
          <Link
            href={`/${locale}/help`}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-border-default px-5 py-2.5 text-sm font-medium text-link hover:bg-bg-surface-subtle"
          >
            {t('contactSupport')}
          </Link>
        </div>
      </section>
    </main>
  );
}

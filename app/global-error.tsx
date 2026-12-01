'use client';

import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-bg-page text-content-primary antialiased">
        <main
          id="main-content"
          className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-12"
        >
          <section
            aria-labelledby="global-error-heading"
            className="rounded-lg border border-border-default bg-bg-surface p-6 shadow-sm"
          >
            <h1 id="global-error-heading" className="text-2xl font-bold">
              Something went wrong on our end
            </h1>
            <p className="mt-3 text-base text-content-secondary">
              An unexpected application error occurred. You can try reloading or return to the home
              page.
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
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-5 py-2.5 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover"
              >
                Try again
              </button>
              <Link
                href="/en"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-5 py-2.5 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
              >
                Go to home page
              </Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CONTENT_PAGES, getContentPageBySlug } from '@/lib/data/content';
import { supportedLocales } from '@/lib/i18n/config';

export const revalidate = 3600;

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    CONTENT_PAGES.map((page) => ({ locale, slug: page.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const page = getContentPageBySlug(params.slug);
  if (!page) {
    return { title: 'Content Not Found' };
  }
  return {
    title: page.title,
    description: page.description,
  };
}

export default async function ContentPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  const { locale, slug } = params;
  setRequestLocale(locale);
  const page = getContentPageBySlug(slug);
  if (!page) {
    notFound();
  }

  const tNav = await getTranslations('nav');
  const tHelp = await getTranslations('help');
  const isAvailableInLocale = page.availableLocales.includes(locale);

  // Ensure minimum 2 related items
  const relatedPages = CONTENT_PAGES.filter((p) => p.slug !== slug);
  const relatedItems = [
    ...relatedPages.map((p) => ({
      title: p.title,
      description: p.description,
      href: `/${locale}/${p.slug}`,
    })),
    {
      title: 'Browse All Public Services',
      description: 'Explore registration, verification, and permit renewal workflows.',
      href: `/${locale}/tasks`,
    },
    {
      title: 'Trust & Grievance Redressal',
      description: 'Official verification, privacy controls, and fee transparency.',
      href: `/${locale}/trust`,
    },
  ].slice(0, 3);

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 text-content-primary">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-content-secondary">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${locale}`} className="text-link underline">
              {tNav('home')}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-content-primary">
            {page.title}
          </li>
        </ol>
      </nav>

      {/* ContentAvailability disclosure when unavailable in active locale */}
      {!isAvailableInLocale ? (
        <aside
          role="note"
          aria-label="Language availability notice"
          className="mb-6 rounded-md border border-border-strong bg-warning-bg p-4 text-sm text-warning-fg"
        >
          <p className="font-semibold">
            This page is not yet available in your selected language ({locale.toUpperCase()}).
          </p>
          <p className="mt-1">
            Showing the English version. Available in:{' '}
            {page.availableLocales.map((loc, idx) => (
              <span key={loc}>
                {idx > 0 ? ', ' : ''}
                <Link href={`/${loc}/${slug}`} className="underline">
                  {loc.toUpperCase()}
                </Link>
              </span>
            ))}
          </p>
        </aside>
      ) : null}

      <article>
        <header className="border-b border-border-default pb-4">
          <h1 className="text-3xl font-bold text-content-primary">{page.title}</h1>
          <p className="mt-2 text-base text-content-secondary">{page.description}</p>
          <p className="mt-2 text-xs text-content-secondary">Last updated: {page.lastUpdated}</p>
        </header>

        {/* ContentSection blocks */}
        <div className="mt-8 space-y-6">
          {page.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-lg border border-border-default bg-bg-surface p-6"
            >
              <h2 className="text-xl font-semibold text-content-primary">{section.heading}</h2>
              <p className="mt-2 text-base text-content-secondary">{section.body}</p>
              {section.mixedLanguageNote ? (
                <p
                  lang={section.mixedLanguageNote.lang}
                  className="mt-3 rounded bg-bg-surface-subtle p-3 text-sm text-content-primary"
                >
                  {section.mixedLanguageNote.text}
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </article>

      {/* Related content Card grid (minimum 2 related items) */}
      <section aria-labelledby="related-content-heading" className="mt-10">
        <h2 id="related-content-heading" className="text-xl font-semibold text-content-primary">
          {tHelp('relatedArticles')}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {relatedItems.map((item) => (
            <article
              key={item.href}
              className="rounded-lg border border-border-default bg-bg-surface p-5"
            >
              <h3 className="text-base font-semibold text-content-primary">
                <Link href={item.href} className="text-link underline">
                  {item.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-content-secondary">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* HelpContactModule with feedback section */}
      <section
        aria-labelledby="content-help-heading"
        className="mt-10 rounded-lg border border-border-default bg-bg-surface-subtle p-6"
      >
        <h2 id="content-help-heading" className="text-lg font-semibold text-content-primary">
          {tHelp('stillNeedHelp')}
        </h2>
        <p className="mt-1 text-sm text-content-secondary">
          {tHelp('wasHelpful')} Visit our Help Center to submit feedback or contact support.
        </p>
        <div className="mt-4">
          <Link
            href={`/${locale}/help`}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
          >
            {tHelp('contactSupport')}
          </Link>
        </div>
      </section>
    </main>
  );
}

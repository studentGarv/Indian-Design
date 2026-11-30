import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HELP_ARTICLES, HELP_CATEGORIES, HELP_FAQS } from '@/lib/data/help';
import { HelpSupportCasesClient } from './HelpSupportCasesClient';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Help & Support Center',
    description:
      'Find answers, browse help categories, read step-by-step guides, or contact support without signing in.',
  };
}

export default async function HelpPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { q?: string };
}) {
  const { locale } = params;
  setRequestLocale(locale);
  const tHelp = await getTranslations('help');
  const tTrust = await getTranslations('trust');
  const query = searchParams.q?.trim() || '';

  const filteredArticles = query
    ? HELP_ARTICLES.filter(
        (art) =>
          art.title.toLowerCase().includes(query.toLowerCase()) ||
          art.summary.toLowerCase().includes(query.toLowerCase()) ||
          art.category.toLowerCase().includes(query.toLowerCase())
      )
    : HELP_ARTICLES;

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-4 py-8 text-content-primary">
      <header className="rounded-lg border border-border-default bg-bg-surface p-6">
        <h1 className="text-3xl font-bold text-content-primary">Help &amp; Support Center</h1>
        <p className="mt-2 text-base text-content-secondary">
          Public help guides and FAQs are available without signing in.
        </p>

        {/* Help-scoped Search */}
        <form
          action={`/${locale}/help`}
          method="get"
          role="search"
          aria-label={tHelp('searchHelp')}
          className="mt-5 flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="help-search-input" className="sr-only">
            {tHelp('searchHelp')}
          </label>
          <input
            id="help-search-input"
            name="q"
            type="search"
            defaultValue={query}
            placeholder={tHelp('searchPlaceholder')}
            className="min-h-11 flex-1 rounded-md border border-border-default bg-bg-surface px-4 py-2 text-base text-content-primary"
          />
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-6 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover"
          >
            Search help
          </button>
        </form>
      </header>

      {/* Conditional authenticated support case list */}
      <HelpSupportCasesClient locale={locale} />

      {/* Search results or zero-result recovery */}
      <section aria-labelledby="help-articles-heading" className="mt-8">
        <h2 id="help-articles-heading" className="text-2xl font-semibold text-content-primary">
          {query ? `Help results for "${query}"` : tHelp('popularTopics')}
        </h2>

        {filteredArticles.length === 0 ? (
          <div className="mt-4 rounded-lg border border-border-default bg-bg-surface p-6">
            <h3 className="text-lg font-semibold text-content-primary">{tHelp('noResults')}</h3>
            <p className="mt-1 text-sm text-content-secondary">{tHelp('noResultsDescription')}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={`/${locale}/help?q=documents`}
                className="inline-flex min-h-11 items-center rounded-md border border-border-default bg-bg-surface-subtle px-3 py-1.5 text-sm text-link underline"
              >
                Try: documents
              </Link>
              <Link
                href={`/${locale}/help?q=language`}
                className="inline-flex min-h-11 items-center rounded-md border border-border-default bg-bg-surface-subtle px-3 py-1.5 text-sm text-link underline"
              >
                Try: language
              </Link>
              <Link
                href={`/${locale}/help`}
                className="inline-flex min-h-11 items-center rounded-md bg-action-primary px-4 py-1.5 text-sm font-medium text-content-on-primary"
              >
                Browse all categories
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredArticles.map((art) => (
              <article
                key={art.id}
                className="rounded-lg border border-border-default bg-bg-surface p-5"
              >
                <p className="text-xs font-medium uppercase text-content-secondary">
                  {art.category}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-content-primary">
                  <Link href={`/${locale}/help/${art.slug}`} className="text-link underline">
                    {art.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-content-secondary">{art.summary}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Category Card grid */}
      <section aria-labelledby="help-categories-heading" className="mt-10">
        <h2 id="help-categories-heading" className="text-2xl font-semibold text-content-primary">
          {tHelp('browseCategories')}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {HELP_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-lg border border-border-default bg-bg-surface p-5"
            >
              <h3 className="text-lg font-semibold text-content-primary">{cat.title}</h3>
              <p className="mt-1 text-sm text-content-secondary">{cat.description}</p>
              <p className="mt-2 text-xs text-content-secondary">{cat.articleCount} guides</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQAccordion */}
      <section aria-labelledby="help-faq-heading" className="mt-10">
        <h2 id="help-faq-heading" className="text-2xl font-semibold text-content-primary">
          {tHelp('faqTitle')}
        </h2>
        <div className="mt-4 space-y-3">
          {HELP_FAQS.map((faq) => (
            <details
              key={faq.question}
              className="rounded-lg border border-border-default bg-bg-surface p-4"
            >
              <summary className="cursor-pointer font-medium text-content-primary">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm text-content-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* HelpContactModule */}
      <section
        aria-labelledby="help-contact-box-heading"
        className="mt-10 rounded-lg border border-border-default bg-bg-surface-subtle p-6"
      >
        <h2 id="help-contact-box-heading" className="text-xl font-semibold text-content-primary">
          {tHelp('stillNeedHelp')}
        </h2>
        <p className="mt-2 text-sm text-content-secondary">
          {tTrust('phone')}: 1800-11-0042 · {tTrust('email')}: support@example.in ·{' '}
          {tTrust('availability', { days: 'Mon–Sat', hours: '9:00 AM – 6:00 PM IST' })}
        </p>
        <div className="mt-4">
          <Link
            href={`/${locale}/account/support`}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-5 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover"
          >
            Open or track a support case
          </Link>
        </div>
      </section>
    </main>
  );
}

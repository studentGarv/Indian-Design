import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HELP_ARTICLES, getHelpArticleBySlug } from '@/lib/data/help';
import { supportedLocales } from '@/lib/i18n/config';
import { ArticleFeedbackClient } from './ArticleFeedbackClient';

export const revalidate = 3600;

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    HELP_ARTICLES.map((art) => ({ locale, articleSlug: art.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { articleSlug: string };
}): Promise<Metadata> {
  const article = getHelpArticleBySlug(params.articleSlug);
  if (!article) {
    return { title: 'Help Article Not Found' };
  }
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function HelpArticlePage({
  params,
}: {
  params: { locale: string; articleSlug: string };
}) {
  const { locale, articleSlug } = params;
  setRequestLocale(locale);
  const article = getHelpArticleBySlug(articleSlug);
  if (!article) {
    notFound();
  }

  const tNav = await getTranslations('nav');
  const isAvailable = article.availableLocales.includes(locale);

  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-8 text-content-primary">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-content-secondary">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${locale}`} className="text-link underline">
              {tNav('home')}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/${locale}/help`} className="text-link underline">
              {tNav('help')}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-content-primary">
            {article.title}
          </li>
        </ol>
      </nav>

      {/* ContentAvailability disclosure */}
      {!isAvailable ? (
        <aside
          role="note"
          aria-label="Language availability notice"
          className="mb-6 rounded-md border border-border-strong bg-warning-bg p-4 text-sm text-warning-fg"
        >
          This help article is not yet translated into {locale.toUpperCase()}. Showing English.
        </aside>
      ) : null}

      <article>
        <header className="border-b border-border-default pb-4">
          <p className="text-xs font-medium uppercase text-content-secondary">{article.category}</p>
          <h1 className="mt-1 text-3xl font-bold text-content-primary">{article.title}</h1>
          <p className="mt-2 text-xs text-content-secondary">Last updated: {article.lastUpdated}</p>
        </header>

        <div className="mt-6 space-y-4 text-base text-content-primary">
          {article.content.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </article>

      <div className="mt-8">
        <ArticleFeedbackClient />
      </div>
    </main>
  );
}

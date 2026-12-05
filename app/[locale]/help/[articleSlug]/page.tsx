import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock3,
  Info,
  Languages,
  ShieldCheck,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FestivalFrame, ScaffoldHeader, SeasonalNotice } from '@/components/design-scaffold';
import { HELP_ARTICLES, getHelpArticleBySlug } from '@/lib/data/help';
import { supportedLocales } from '@/lib/i18n/config';
import { ArticleFeedbackClient } from './ArticleFeedbackClient';

export const revalidate = 3600;

const stepLabels = ['Before you begin', 'Follow the process', 'Keep for later'];

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    HELP_ARTICLES.map((article) => ({ locale, articleSlug: article.slug }))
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
    title: `${article.title} | Help Centre`,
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
  const wordCount = article.content.join(' ').split(/\s+/).length;
  const readingMinutes = Math.max(2, Math.ceil(wordCount / 180));
  const relatedArticles = HELP_ARTICLES.filter(
    (candidate) => candidate.category === article.category && candidate.id !== article.id
  ).slice(0, 2);

  return (
    <div className="scaffold-page help-article-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="help-article-main">
        <div className="scaffold-container">
          <nav aria-label="Breadcrumb" className="help-breadcrumb">
            <ol>
              <li>
                <Link href={`/${locale}`}>{tNav('home')}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/${locale}/help`}>{tNav('help')}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{article.title}</li>
            </ol>
          </nav>

          {!isAvailable ? (
            <aside className="help-language-notice" aria-label="Language availability notice">
              <Languages aria-hidden="true" size={20} />
              <p>
                <strong>English version shown</strong>
                This guide is not translated into {locale.toUpperCase()} yet. Navigation and
                controls remain in your chosen language.
              </p>
            </aside>
          ) : null}

          <header className="help-article-hero">
            <Link className="help-article-back" href={`/${locale}/help`}>
              <ArrowLeft aria-hidden="true" size={17} /> All help guides
            </Link>
            <p className="help-article-hero__category">{article.category}</p>
            <h1>{article.title}</h1>
            <p className="help-article-hero__summary">{article.summary}</p>
            <dl className="help-article-hero__meta">
              <div>
                <dt>
                  <Clock3 aria-hidden="true" size={16} /> Reading time
                </dt>
                <dd>{readingMinutes} minutes</dd>
              </div>
              <div>
                <dt>
                  <BookOpen aria-hidden="true" size={16} /> Guide format
                </dt>
                <dd>{article.content.length} clear steps</dd>
              </div>
              <div>
                <dt>
                  <Info aria-hidden="true" size={16} /> Last updated
                </dt>
                <dd>{article.lastUpdated}</dd>
              </div>
            </dl>
          </header>

          <div className="help-article-layout">
            <article className="help-article-content">
              <section className="help-article-intro" aria-labelledby="guide-overview-heading">
                <p>मार्गदर्शन · Guidance</p>
                <h2 id="guide-overview-heading">What you need to know</h2>
                <span>
                  Work through these points in order. You can print or save this guide when you
                  finish.
                </span>
              </section>

              <ol className="help-article-steps">
                {article.content.map((paragraph, index) => (
                  <li id={`guide-step-${index + 1}`} key={paragraph}>
                    <span className="help-article-step__number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="help-article-step__eyebrow">
                        {stepLabels[index] || `Step ${index + 1}`}
                      </p>
                      <h2>Step {index + 1}</h2>
                      <p>{paragraph}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <aside className="help-safety-note" aria-labelledby="help-safety-heading">
                <ShieldCheck aria-hidden="true" size={24} />
                <div>
                  <p>Remember</p>
                  <h2 id="help-safety-heading">Keep sensitive details private</h2>
                  <span>
                    Never share passwords, OTPs, payment PINs, or complete identity numbers in a
                    support message. A genuine agent will not ask for them.
                  </span>
                </div>
              </aside>

              <ArticleFeedbackClient />
            </article>

            <aside className="help-article-aside" aria-label="Guide navigation">
              <nav aria-labelledby="help-on-page-heading">
                <p>Quick route</p>
                <h2 id="help-on-page-heading">In this guide</h2>
                <ol>
                  {article.content.map((_, index) => (
                    <li key={index}>
                      <a href={`#guide-step-${index + 1}`}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        {stepLabels[index] || `Step ${index + 1}`}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="help-article-aside__support">
                <p>Still unsure?</p>
                <h2>Ask a person</h2>
                <span>Open a support case and receive a reference number immediately.</span>
                <Link href={`/${locale}/account/support`}>
                  Contact support <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </aside>
          </div>

          {relatedArticles.length > 0 ? (
            <section className="help-related" aria-labelledby="related-help-heading">
              <div className="help-section-heading">
                <div>
                  <p>Continue learning</p>
                  <h2 id="related-help-heading">Related help guides</h2>
                </div>
              </div>
              <div className="help-related__grid">
                {relatedArticles.map((related) => (
                  <article key={related.id}>
                    <span>{related.category}</span>
                    <h3>
                      <Link href={`/${locale}/help/${related.slug}`}>{related.title}</Link>
                    </h3>
                    <p>{related.summary}</p>
                    <Link href={`/${locale}/help/${related.slug}`}>
                      Read next <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </main>

      <footer className="scaffold-footer">
        <div className="scaffold-container scaffold-footer__inner">
          <p>Guidance that explains what to do, what to keep, and what happens next.</p>
          <span>समझ · Understand · புரிதல்</span>
        </div>
      </footer>
    </div>
  );
}

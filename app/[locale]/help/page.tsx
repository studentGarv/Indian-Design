import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Accessibility,
  ArrowRight,
  BookOpenCheck,
  Compass,
  FileQuestion,
  Languages,
  LifeBuoy,
  LockKeyhole,
  Mail,
  PhoneCall,
  ReceiptIndianRupee,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FestivalFrame, ScaffoldHeader, SeasonalNotice } from '@/components/design-scaffold';
import { HELP_ARTICLES, HELP_CATEGORIES, HELP_FAQS } from '@/lib/data/help';
import { HelpSupportCasesClient } from './HelpSupportCasesClient';

export const revalidate = 3600;

interface HelpSearchParams {
  q?: string;
  category?: string;
}

const categoryDetails = {
  'getting-started': {
    Icon: Compass,
    script: 'आरंभ',
    tone: 'saffron',
  },
  'language-accessibility': {
    Icon: Accessibility,
    script: 'அணுகல்',
    tone: 'green',
  },
  'account-security': {
    Icon: LockKeyhole,
    script: 'সুরক্ষা',
    tone: 'indigo',
  },
  'fees-payments': {
    Icon: ReceiptIndianRupee,
    script: 'હિસાબ',
    tone: 'gold',
  },
} as const;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: HelpSearchParams;
}): Promise<Metadata> {
  const query = searchParams.q?.trim();
  return {
    title: query ? `Help results for “${query}”` : 'Help & Support Centre',
    description:
      'Find answers, browse help categories, read step-by-step guides, or contact support without signing in.',
  };
}

export default async function HelpPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: HelpSearchParams;
}) {
  const { locale } = params;
  setRequestLocale(locale);
  const tHelp = await getTranslations('help');
  const tTrust = await getTranslations('trust');
  const query = searchParams.q?.trim() || '';
  const activeCategory = HELP_CATEGORIES.find((category) => category.id === searchParams.category);

  const normalizedQuery = query.toLocaleLowerCase(locale);
  const filteredArticles = HELP_ARTICLES.filter((article) => {
    const categoryMatches = activeCategory ? article.category === activeCategory.title : true;
    const queryMatches = query
      ? [article.title, article.summary, article.category, ...article.content].some((value) =>
          value.toLocaleLowerCase(locale).includes(normalizedQuery)
        )
      : true;
    return categoryMatches && queryMatches;
  });

  const hasFilters = Boolean(query || activeCategory);

  return (
    <div className="scaffold-page help-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="help-main">
        <header className="help-hero">
          <div className="scaffold-container help-hero__layout">
            <div className="help-hero__copy">
              <p className="scaffold-eyebrow">सहायता · Help that moves with you</p>
              <h1>
                Find the answer.
                <em>Continue with confidence.</em>
              </h1>
              <p>
                Clear guidance for documents, languages, account safety, fees, and receipts. Browse
                freely—sign-in is only needed when you want to manage a support case.
              </p>

              <search className="help-search">
                <form action={`/${locale}/help`} method="get">
                  <label htmlFor="help-search-input">{tHelp('searchHelp')}</label>
                  <div className="help-search__row">
                    <Search aria-hidden="true" size={20} />
                    <input
                      id="help-search-input"
                      name="q"
                      type="search"
                      defaultValue={query}
                      placeholder={tHelp('searchPlaceholder')}
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="search"
                    />
                    <button type="submit">Search help</button>
                  </div>
                </form>
              </search>

              <div className="help-hero__suggestions" aria-label="Suggested searches">
                <span>Try:</span>
                <Link href={`/${locale}/help?q=documents#help-library`}>documents</Link>
                <Link href={`/${locale}/help?q=language#help-library`}>language</Link>
                <Link href={`/${locale}/help?q=receipt#help-library`}>receipt</Link>
              </div>
            </div>

            <aside className="help-script-panel" aria-label="Help centre highlights">
              <div className="help-script-panel__words" aria-hidden="true">
                <span lang="hi">सहायता</span>
                <span lang="bn">সহায়তা</span>
                <span lang="ta">உதவி</span>
              </div>
              <div className="help-script-panel__promise">
                <ShieldCheck aria-hidden="true" size={22} />
                <div>
                  <strong>Safe, public guidance</strong>
                  <span>No account needed to read any guide.</span>
                </div>
              </div>
              <dl>
                <div>
                  <dt>Guides</dt>
                  <dd>{HELP_ARTICLES.length}</dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>10</dd>
                </div>
                <div>
                  <dt>Support</dt>
                  <dd>Mon–Sat</dd>
                </div>
              </dl>
            </aside>
          </div>
        </header>

        <HelpSupportCasesClient locale={locale} />

        <section className="help-category-section" aria-labelledby="help-categories-heading">
          <div className="scaffold-container">
            <div className="help-section-heading">
              <div>
                <p>Choose your path</p>
                <h2 id="help-categories-heading">{tHelp('browseCategories')}</h2>
              </div>
              <span>Four clear starting points, designed for quick scanning.</span>
            </div>

            <div className="help-category-grid">
              {HELP_CATEGORIES.map((category, index) => {
                const details = categoryDetails[category.id as keyof typeof categoryDetails];
                const Icon = details.Icon;
                const isCurrent = activeCategory?.id === category.id;
                return (
                  <Link
                    key={category.id}
                    className={`help-category-card help-category-card--${details.tone}`}
                    href={`/${locale}/help?category=${category.id}#help-library`}
                    aria-current={isCurrent ? 'page' : undefined}
                  >
                    <span className="help-category-card__number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="help-category-card__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span className="help-category-card__script" aria-hidden="true">
                      {details.script}
                    </span>
                    <strong>{category.title}</strong>
                    <span>{category.description}</span>
                    <small>
                      {category.articleCount} guides <ArrowRight aria-hidden="true" size={16} />
                    </small>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section id="help-library" className="help-library" aria-labelledby="help-articles-heading">
          <div className="scaffold-container">
            <div className="help-library__head">
              <div>
                <p>{hasFilters ? 'Filtered guidance' : 'Most useful now'}</p>
                <h2 id="help-articles-heading">
                  {query
                    ? `Results for “${query}”`
                    : activeCategory
                      ? activeCategory.title
                      : tHelp('popularTopics')}
                </h2>
              </div>
              <div className="help-library__status">
                <BookOpenCheck aria-hidden="true" size={19} />
                <p aria-live="polite">
                  {filteredArticles.length} guide{filteredArticles.length === 1 ? '' : 's'} found
                </p>
                {hasFilters ? (
                  <Link href={`/${locale}/help#help-library`}>Clear filters</Link>
                ) : null}
              </div>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="help-empty">
                <span aria-hidden="true">
                  <FileQuestion size={32} />
                </span>
                <p className="help-empty__script" aria-hidden="true">
                  उत्तर खोजें
                </p>
                <h3>{tHelp('noResults')}</h3>
                <p>{tHelp('noResultsDescription')}</p>
                <div>
                  <Link className="help-button help-button--primary" href={`/${locale}/help`}>
                    Browse every guide
                  </Link>
                  <Link className="help-button" href={`/${locale}/account/support`}>
                    Ask support
                  </Link>
                </div>
              </div>
            ) : (
              <ol className="help-guide-grid">
                {filteredArticles.map((article, index) => (
                  <li key={article.id}>
                    <article className="help-guide-card">
                      <div className="help-guide-card__meta">
                        <span>{article.category}</span>
                        <span aria-label={`Guide ${index + 1} of ${filteredArticles.length}`}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3>
                        <Link href={`/${locale}/help/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p>{article.summary}</p>
                      <Link
                        className="help-guide-card__action"
                        href={`/${locale}/help/${article.slug}`}
                      >
                        Read guide <ArrowRight aria-hidden="true" size={17} />
                      </Link>
                    </article>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        <section className="help-faq" aria-labelledby="help-faq-heading">
          <div className="scaffold-container help-faq__layout">
            <div className="help-faq__intro">
              <p>सीधे जवाब · Straight answers</p>
              <h2 id="help-faq-heading">{tHelp('faqTitle')}</h2>
              <span>
                The essentials about accounts, interrupted connections, and support references.
              </span>
            </div>
            <div className="help-faq__items">
              {HELP_FAQS.map((faq, index) => (
                <details key={faq.question}>
                  <summary>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {faq.question}
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="help-contact" aria-labelledby="help-contact-heading">
          <div className="scaffold-container help-contact__layout">
            <div className="help-contact__title">
              <span aria-hidden="true">
                <LifeBuoy size={28} />
              </span>
              <div>
                <p>Human help, when you need it</p>
                <h2 id="help-contact-heading">{tHelp('stillNeedHelp')}</h2>
              </div>
            </div>

            <div className="help-contact__channels">
              <a href="tel:1800110042">
                <PhoneCall aria-hidden="true" size={19} />
                <span>
                  <small>{tTrust('phone')}</small>
                  1800-11-0042
                </span>
              </a>
              <a href="mailto:support@example.in">
                <Mail aria-hidden="true" size={19} />
                <span>
                  <small>{tTrust('email')}</small>
                  support@example.in
                </span>
              </a>
              <span className="help-contact__availability">
                <Languages aria-hidden="true" size={19} />
                <span>
                  <small>Availability</small>
                  Mon–Sat · 9:00 AM–6:00 PM IST
                </span>
              </span>
            </div>

            <Link className="help-contact__action" href={`/${locale}/account/support`}>
              <LifeBuoy aria-hidden="true" size={18} />
              Open or track a case
            </Link>
          </div>
        </section>
      </main>

      <footer className="scaffold-footer">
        <div className="scaffold-container scaffold-footer__inner">
          <p>Public guidance designed to stay clear across languages, devices, and contexts.</p>
          <span>सहायता · Help · உதவி</span>
        </div>
      </footer>
    </div>
  );
}

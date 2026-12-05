'use client';

/* eslint-disable jsx-a11y/no-redundant-roles -- Safari needs an explicit list role when CSS removes markers. */

import { useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  CalendarDays,
  CheckCircle2,
  FileSearch,
  Languages,
  LifeBuoy,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { localeMetadata, supportedLocales, type SupportedLocale } from '@/lib/i18n/config';
import type { SearchResponse, SearchResultType } from '@/lib/search/types';

interface SearchClientProps {
  locale: string;
  initialQuery: string;
  initialType: string;
  initialLanguage: string;
  initialData: SearchResponse;
}

const TYPE_OPTIONS: Array<{ value: 'all' | SearchResultType; label: string }> = [
  { value: 'all', label: 'Everything' },
  { value: 'task', label: 'Services & tasks' },
  { value: 'help', label: 'Help articles' },
  { value: 'trust', label: 'Trust & policies' },
  { value: 'content', label: 'Information' },
];

const RESULT_ICONS = {
  task: CheckCircle2,
  help: LifeBuoy,
  trust: ShieldCheck,
  content: BookOpenText,
} as const;

export function SearchClient({
  locale,
  initialQuery,
  initialType,
  initialLanguage,
  initialData,
}: SearchClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState(initialType);
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    setQuery(initialQuery);
    setType(initialType);
    setLanguage(initialLanguage);
  }, [initialLanguage, initialQuery, initialType]);

  const activeFilterCount = [initialQuery, initialType !== 'all', initialLanguage !== 'all'].filter(
    Boolean
  ).length;
  const totalPages = Math.max(1, Math.ceil(initialData.total / initialData.pageSize));
  const currentLocale = localeMetadata[locale as SupportedLocale] ?? localeMetadata.en;

  function buildHref(nextQuery: string, nextType: string, nextLanguage: string, page = 1) {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (nextType !== 'all') params.set('type', nextType);
    if (nextLanguage !== 'all') params.set('language', nextLanguage);
    if (page > 1) params.set('page', String(page));
    const queryString = params.toString();
    return queryString ? `${pathname}?${queryString}` : pathname;
  }

  function navigate(nextQuery: string, nextType: string, nextLanguage: string) {
    startTransition(() => {
      router.push(buildHref(nextQuery, nextType, nextLanguage));
    });
    setMobileFiltersOpen(false);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(query, type, language);
  }

  function applySuggestion(suggestion: string) {
    setQuery(suggestion);
    navigate(suggestion, type, language);
  }

  function formatDate(value?: string) {
    if (!value) return null;
    return new Intl.DateTimeFormat(currentLocale.dateLocale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(value));
  }

  return (
    <div className="scaffold-container search-workspace__layout">
      <div className="search-filters">
        <button
          type="button"
          className="search-filters__toggle"
          aria-expanded={mobileFiltersOpen}
          aria-controls="search-filter-panel"
          onClick={() => setMobileFiltersOpen((current) => !current)}
        >
          <SlidersHorizontal aria-hidden="true" size={19} />
          Search &amp; filters
          {activeFilterCount > 0 ? <span>{activeFilterCount}</span> : null}
        </button>

        <div
          id="search-filter-panel"
          className={`search-filters__panel${mobileFiltersOpen ? ' is-open' : ''}`}
        >
          <div className="search-filters__heading">
            <div>
              <p lang="hi">अपनी खोज सुधारें</p>
              <h2 id="search-form-title">Refine your search</h2>
            </div>
            <button
              type="button"
              className="search-filters__close"
              aria-label="Close search filters"
              onClick={() => setMobileFiltersOpen(false)}
            >
              <X aria-hidden="true" size={20} />
            </button>
          </div>

          <search>
            <form
              action={pathname}
              method="get"
              aria-labelledby="search-form-title"
              onSubmit={handleSubmit}
            >
              <div className="search-query-field">
                <label htmlFor="site-search-query">What are you trying to do?</label>
                <p id="site-search-hint">
                  Try a service, document, fee, or outcome. Romanized Hindi is supported.
                </p>
                <div>
                  <Search aria-hidden="true" size={20} />
                  <input
                    id="site-search-query"
                    name="q"
                    type="search"
                    value={query}
                    maxLength={200}
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="search"
                    aria-describedby="site-search-hint"
                    placeholder="e.g. renew permit or madad"
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </div>
              </div>

              <fieldset className="search-filter-group">
                <legend>What should we search?</legend>
                <div className="search-filter-options">
                  {TYPE_OPTIONS.map((option) => {
                    const id = `search-type-${option.value}`;
                    return (
                      <div key={option.value}>
                        <input
                          id={id}
                          type="radio"
                          name="type"
                          value={option.value}
                          checked={type === option.value}
                          onChange={(event) => setType(event.target.value)}
                        />
                        <label htmlFor={id}>{option.label}</label>
                      </div>
                    );
                  })}
                </div>
              </fieldset>

              <div className="search-language-field">
                <label htmlFor="search-language">Content language</label>
                <div>
                  <Languages aria-hidden="true" size={18} />
                  <select
                    id="search-language"
                    name="language"
                    value={language}
                    onChange={(event) => setLanguage(event.target.value)}
                  >
                    <option value="all">All available languages</option>
                    {supportedLocales.map((localeCode) => {
                      const metadata = localeMetadata[localeCode];
                      return (
                        <option key={localeCode} value={localeCode}>
                          {metadata.name === metadata.nativeName
                            ? metadata.name
                            : `${metadata.name} · ${metadata.nativeName}`}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div className="search-filter-actions">
                <button type="submit" className="search-button search-button--primary">
                  <Search aria-hidden="true" size={18} /> Show results
                </button>
                <Link className="search-filter-clear" href={pathname}>
                  Clear all
                </Link>
              </div>
            </form>
          </search>

          <p className="search-privacy-note">
            <ShieldCheck aria-hidden="true" size={17} /> Public searches do not require an account.
            Avoid entering personal identity numbers.
          </p>
        </div>
      </div>

      <section
        id="search-results"
        className="search-results"
        aria-labelledby="search-results-title"
        aria-busy={isPending}
      >
        <div className="search-results__head">
          <div>
            <p>{initialQuery ? 'Search results' : 'Browse the index'}</p>
            <h2 id="search-results-title">
              {initialQuery
                ? `${initialData.total} result${initialData.total === 1 ? '' : 's'} for “${initialQuery}”`
                : `${initialData.total} public resources`}
            </h2>
          </div>
          <p className="search-results__status" role="status" aria-live="polite">
            {initialData.total === 0
              ? 'No matches found'
              : `Showing ${Math.min(
                  (initialData.page - 1) * initialData.pageSize + 1,
                  initialData.total
                )}–${Math.min(initialData.page * initialData.pageSize, initialData.total)}`}
          </p>
        </div>

        {initialQuery && initialData.detectedScript ? (
          <div className="search-script-detected">
            <FileSearch aria-hidden="true" size={18} />
            <span>
              <strong>{initialData.detectedScript} script recognised</strong>
              {initialData.normalizedQuery &&
              initialData.normalizedQuery !== initialQuery.toLowerCase()
                ? ' · Related Indian-language terms included'
                : ' · Typo-tolerant matching is on'}
            </span>
          </div>
        ) : null}

        {isPending ? (
          <div className="search-pending">
            <progress aria-label="Updating search results" />
            <span>Finding the best matches…</span>
          </div>
        ) : null}

        {initialData.results.length === 0 ? (
          <div className="search-empty">
            <div className="search-empty__mark" aria-hidden="true">
              शून्य
            </div>
            <p className="search-empty__eyebrow">No exact match this time</p>
            <h3>Try a shorter phrase or describe your goal.</h3>
            <p>
              Search for what you want to complete—such as “verify certificate”—instead of a
              department or office name.
            </p>

            {initialData.suggestions?.length ? (
              <div className="search-empty__suggestions" aria-label="Suggested searches">
                <span>
                  <Sparkles aria-hidden="true" size={16} /> Try one of these
                </span>
                <div>
                  {initialData.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => applySuggestion(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="search-empty__actions">
              <Link className="search-button search-button--primary" href={`/${locale}/tasks`}>
                Browse all services <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <Link className="search-button" href={`/${locale}/help`}>
                Ask for help
              </Link>
            </div>
          </div>
        ) : (
          <ol className="search-result-list" role="list">
            {initialData.results.map((result, index) => {
              const Icon = RESULT_ICONS[result.type];
              const updatedDate = formatDate(result.metadata?.lastUpdated);
              return (
                <li key={result.id}>
                  <article className={`search-result-card search-result-card--${result.type}`}>
                    <div className="search-result-card__index" aria-hidden="true">
                      {String((initialData.page - 1) * initialData.pageSize + index + 1).padStart(
                        2,
                        '0'
                      )}
                    </div>
                    <div className="search-result-card__icon" aria-hidden="true">
                      <Icon size={21} />
                    </div>
                    <div className="search-result-card__body">
                      <div className="search-result-card__meta">
                        <span>{result.typeLabel}</span>
                        {result.metadata?.category ? <span>{result.metadata.category}</span> : null}
                        <span lang={result.language}>{result.language.toUpperCase()}</span>
                      </div>
                      <h3>
                        <Link href={result.url}>{result.title}</Link>
                      </h3>
                      <p>{result.excerpt}</p>
                      {updatedDate ? (
                        <small>
                          <CalendarDays aria-hidden="true" size={15} /> Updated {updatedDate}
                        </small>
                      ) : null}
                    </div>
                    <span className="search-result-card__action" aria-hidden="true">
                      Open
                      <ArrowRight aria-hidden="true" size={18} />
                    </span>
                  </article>
                </li>
              );
            })}
          </ol>
        )}

        {totalPages > 1 ? (
          <nav className="search-pagination" aria-label="Search result pages">
            {initialData.page > 1 ? (
              <Link
                className="search-pagination__direction"
                href={buildHref(initialQuery, initialType, initialLanguage, initialData.page - 1)}
              >
                <ArrowLeft aria-hidden="true" size={17} /> Previous
              </Link>
            ) : (
              <span className="search-pagination__direction is-disabled" aria-disabled="true">
                <ArrowLeft aria-hidden="true" size={17} /> Previous
              </span>
            )}

            <div>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                <Link
                  key={pageNumber}
                  href={buildHref(initialQuery, initialType, initialLanguage, pageNumber)}
                  aria-current={pageNumber === initialData.page ? 'page' : undefined}
                >
                  <span className="sr-only">Page </span>
                  {pageNumber}
                </Link>
              ))}
            </div>

            {initialData.page < totalPages ? (
              <Link
                className="search-pagination__direction"
                href={buildHref(initialQuery, initialType, initialLanguage, initialData.page + 1)}
              >
                Next <ArrowRight aria-hidden="true" size={17} />
              </Link>
            ) : (
              <span className="search-pagination__direction is-disabled" aria-disabled="true">
                Next <ArrowRight aria-hidden="true" size={17} />
              </span>
            )}
          </nav>
        ) : null}
      </section>
    </div>
  );
}

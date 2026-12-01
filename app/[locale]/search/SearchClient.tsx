'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import type { SearchResponse } from '@/lib/search/types';

interface SearchClientProps {
  locale: string;
  initialQuery: string;
  initialType: string;
  initialLanguage: string;
  initialData: SearchResponse;
}

export function SearchClient({
  locale,
  initialQuery,
  initialType,
  initialLanguage,
  initialData,
}: SearchClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [queryInput, setQueryInput] = useState(initialQuery);

  function navigateWithParams(nextQuery: string, nextType: string, nextLang: string) {
    const qp = new URLSearchParams();
    if (nextQuery.trim()) qp.set('q', nextQuery.trim());
    if (nextType && nextType !== 'all') qp.set('type', nextType);
    if (nextLang && nextLang !== 'all') qp.set('language', nextLang);
    const qs = qp.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    navigateWithParams(queryInput, initialType, initialLanguage);
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} role="search" aria-label="Site search" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="site-search-input" className="sr-only">
              Search services, help articles, and policies
            </label>
            <input
              id="site-search-input"
              type="search"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Search in English, Hindi, Romanized Hindi, or regional scripts…"
              className="min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-4 py-2 text-base text-content-primary"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-6 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover"
          >
            Search
          </button>
        </div>

        {/* Progressive filter options */}
        <div className="flex flex-wrap gap-4">
          <div>
            <label
              htmlFor="search-type-filter"
              className="mr-2 text-sm font-medium text-content-secondary"
            >
              Result type:
            </label>
            <select
              id="search-type-filter"
              value={initialType}
              onChange={(e) => navigateWithParams(queryInput, e.target.value, initialLanguage)}
              className="min-h-11 rounded-md border border-border-default bg-bg-surface px-3 py-1.5 text-sm text-content-primary"
            >
              <option value="all">All types</option>
              <option value="task">Tasks &amp; services</option>
              <option value="help">Help articles</option>
              <option value="trust">Trust &amp; policies</option>
              <option value="content">Information</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="search-lang-filter"
              className="mr-2 text-sm font-medium text-content-secondary"
            >
              Content language:
            </label>
            <select
              id="search-lang-filter"
              value={initialLanguage}
              onChange={(e) => navigateWithParams(queryInput, initialType, e.target.value)}
              className="min-h-11 rounded-md border border-border-default bg-bg-surface px-3 py-1.5 text-sm text-content-primary"
            >
              <option value="all">All languages</option>
              <option value="en">English</option>
              <option value="hi">Hindi (हिन्दी)</option>
            </select>
          </div>
        </div>
      </form>

      {/* Results list */}
      <section aria-label="Search results" aria-live="polite">
        <p className="mb-4 text-sm text-content-secondary">
          {initialData.total} result{initialData.total === 1 ? '' : 's'}
          {initialQuery ? ` for "${initialQuery}"` : ''}
        </p>

        {initialData.results.length === 0 ? (
          <div className="rounded-lg border border-border-default bg-bg-surface p-6">
            <h2 className="text-lg font-semibold text-content-primary">
              No matching results found
            </h2>
            <p className="mt-1 text-sm text-content-secondary">
              Try a simpler keyword, check spelling, or choose a popular service below:
            </p>
            {initialData.suggestions && initialData.suggestions.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {initialData.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setQueryInput(suggestion);
                      navigateWithParams(suggestion, initialType, initialLanguage);
                    }}
                    className="inline-flex min-h-11 items-center rounded-md border border-border-default bg-bg-surface-subtle px-3 py-1.5 text-sm text-content-primary hover:bg-bg-surface"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/tasks`}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary"
              >
                Browse all tasks
              </Link>
              <Link
                href={`/${locale}/help`}
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary"
              >
                Contact support
              </Link>
            </div>
          </div>
        ) : (
          <ul className="space-y-4">
            {initialData.results.map((result) => (
              <li
                key={result.id}
                className="rounded-lg border border-border-default bg-bg-surface p-5"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-content-secondary">
                  <span className="rounded bg-bg-surface-subtle px-2.5 py-0.5 text-content-primary">
                    Type: {result.typeLabel}
                  </span>
                  <span>Language: {result.language.toUpperCase()}</span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-content-primary">
                  <Link href={result.url} className="text-link underline">
                    {result.title}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-content-secondary">{result.excerpt}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

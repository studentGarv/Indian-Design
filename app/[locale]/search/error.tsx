'use client';

import Link from 'next/link';
import { ArrowLeft, RefreshCw, SearchX } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { FestivalFrame, ScaffoldHeader, SeasonalNotice } from '@/components/design-scaffold';

export default function SearchError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const locale = pathname.split('/').filter(Boolean)[0] || 'en';

  return (
    <div className="scaffold-page search-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />
      <main id="main-content" className="search-error">
        <div className="scaffold-container search-error__layout">
          <div className="search-error__mark" aria-hidden="true">
            <SearchX size={44} />
            <span lang="hi">फिर से</span>
          </div>
          <div>
            <p className="scaffold-eyebrow">Search is temporarily unavailable</p>
            <h1>We could not complete this search.</h1>
            <p>
              Your query has not been lost. Try again, or browse public services while Search
              recovers.
            </p>
            <div className="search-error__actions">
              <button
                type="button"
                className="search-button search-button--primary"
                onClick={reset}
              >
                <RefreshCw aria-hidden="true" size={18} /> Try again
              </button>
              <Link className="search-button" href={`/${locale}/tasks`}>
                <ArrowLeft aria-hidden="true" size={18} /> Browse services
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

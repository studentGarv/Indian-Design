import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Languages, Search, Sparkles } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { FestivalFrame, ScaffoldHeader, SeasonalNotice } from '@/components/design-scaffold';
import { supportedLocales } from '@/lib/i18n/config';
import { executeSearch } from '@/lib/search/engine';
import type { SearchResultType } from '@/lib/search/types';
import { SearchClient } from './SearchClient';

interface SearchPageParams {
  q?: string;
  type?: string;
  language?: string;
  page?: string;
}

const PAGE_SIZE = 6;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchPageParams;
}): Promise<Metadata> {
  const query = searchParams.q?.trim();
  return {
    title: query ? `Search results for “${query}”` : 'Search Services & Help',
    description:
      'Search public services, help articles, trust information, and practical guides across Indian languages and scripts.',
  };
}

export default function SearchPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: SearchPageParams;
}) {
  const { locale } = params;
  setRequestLocale(locale);
  const query = searchParams.q?.trim().slice(0, 200) ?? '';
  const allowedTypes = ['task', 'help', 'trust', 'content'];
  const activeType = allowedTypes.includes(searchParams.type ?? '') ? searchParams.type! : 'all';
  const activeLanguage = (supportedLocales as readonly string[]).includes(
    searchParams.language ?? ''
  )
    ? searchParams.language!
    : 'all';
  const page = Math.max(1, Number.parseInt(searchParams.page || '1', 10) || 1);

  const initialData = executeSearch(
    {
      query,
      locale,
      scope: 'public',
      filters: {
        ...(activeType !== 'all' ? { type: [activeType as SearchResultType] } : {}),
        ...(activeLanguage !== 'all' ? { language: [activeLanguage] } : {}),
      },
      pagination: { page, pageSize: PAGE_SIZE },
    },
    false
  );

  return (
    <div className="scaffold-page search-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="search-main">
        <header className="search-hero">
          <div className="scaffold-container search-hero__layout">
            <div className="search-hero__copy">
              <p className="scaffold-eyebrow">One search · many Indian scripts</p>
              <h1>
                Search across services.
                <em>Find the right next step.</em>
              </h1>
              <p className="search-hero__lede">
                Look across public services, practical help, fees, and official trust information.
                Search in English, Indian scripts, or familiar words such as seva, madad, and shulk.
              </p>

              <nav className="search-popular" aria-label="Popular searches">
                <span>
                  <Sparkles aria-hidden="true" size={16} /> Popular
                </span>
                <Link href={`/${locale}/search?q=apply`}>Apply for a service</Link>
                <Link href={`/${locale}/search?q=verify+certificate`}>Verify a certificate</Link>
                <Link href={`/${locale}/search?q=fees`}>Fees &amp; eligibility</Link>
              </nav>
            </div>

            <figure className="search-script-board" aria-labelledby="search-script-caption">
              <div className="search-script-board__orbit" aria-hidden="true">
                <Search size={42} />
              </div>
              <div className="search-script-board__words" aria-hidden="true">
                <span lang="hi">खोज</span>
                <span lang="ta">தேடல்</span>
                <span lang="bn">অনুসন্ধান</span>
                <span lang="pa">ਖੋਜ</span>
              </div>
              <div className="search-script-board__facts">
                <span>
                  <Languages aria-hidden="true" size={17} /> 10 language routes
                </span>
                <span>4 content types</span>
                <span>No sign-in required</span>
              </div>
              <figcaption id="search-script-caption">
                One inclusive search pattern for varied language, literacy, and device contexts.
              </figcaption>
            </figure>
          </div>
        </header>

        <section id="search-workspace" className="search-workspace" aria-label="Search workspace">
          <SearchClient
            locale={locale}
            initialQuery={query}
            initialType={activeType}
            initialLanguage={activeLanguage}
            initialData={initialData}
          />
        </section>

        <aside className="search-help-strip" aria-label="Search support">
          <div className="scaffold-container">
            <div>
              <p>Still deciding where to begin?</p>
              <h2>Describe the outcome you need—not the department name.</h2>
            </div>
            <Link href={`/${locale}/help`}>
              Visit the Help Centre <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </aside>
      </main>
    </div>
  );
}

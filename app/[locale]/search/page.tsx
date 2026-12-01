import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { executeSearch } from '@/lib/search/engine';
import type { SearchResultType } from '@/lib/search/types';
import { SearchClient } from './SearchClient';

interface SearchPageParams {
  q?: string;
  type?: string;
  language?: string;
  page?: string;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchPageParams;
}): Promise<Metadata> {
  const q = searchParams.q?.trim();
  return {
    title: q ? `Search: ${q}` : 'Search Services & Help',
    description:
      'Search public services, help articles, and trust policies in 10 Indian languages.',
  };
}

export default function SearchPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: SearchPageParams;
}) {
  setRequestLocale(params.locale);
  const query = searchParams.q ?? '';
  const activeType = searchParams.type ?? 'all';
  const activeLanguage = searchParams.language ?? 'all';
  const page = Math.max(1, Number.parseInt(searchParams.page || '1', 10) || 1);

  const initialData = executeSearch(
    {
      query,
      locale: params.locale,
      scope: 'public',
      filters: {
        ...(activeType !== 'all' ? { type: [activeType as SearchResultType] } : {}),
        ...(activeLanguage !== 'all' ? { language: [activeLanguage] } : {}),
      },
      pagination: { page, pageSize: 10 },
    },
    false
  );

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 text-content-primary">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-content-primary">Search</h1>
        <p className="mt-2 text-base text-content-secondary">
          Find services, help articles, and official trust information.
        </p>
      </header>

      <SearchClient
        locale={params.locale}
        initialQuery={query}
        initialType={activeType}
        initialLanguage={activeLanguage}
        initialData={initialData}
      />
    </main>
  );
}

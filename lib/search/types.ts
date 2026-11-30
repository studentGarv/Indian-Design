export type SearchResultType = 'task' | 'help' | 'trust' | 'content';

export type SearchScope = 'public' | 'account';

export interface SearchQuery {
  query: string;
  locale: string;
  filters?: {
    type?: SearchResultType[];
    language?: string[];
    dateRange?: { start: Date; end: Date };
  };
  pagination: {
    page: number;
    pageSize: number;
  };
  scope?: SearchScope;
}

export interface SearchResult {
  id: string;
  type: SearchResultType;
  typeLabel: string;
  title: string;
  excerpt: string;
  url: string;
  language: string;
  relevance: number;
  metadata?: {
    category?: string;
    lastUpdated?: string;
  };
}

export interface SearchResponse {
  results: SearchResult[];
  total: number;
  page: number;
  pageSize: number;
  query: string;
  normalizedQuery?: string;
  detectedScript?: string;
  suggestions?: string[];
}

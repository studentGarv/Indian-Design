import { describe, expect, it } from 'vitest';
import { detectScript, executeSearch, normalizeQueryTokens } from '@/lib/search/engine';
import type { SearchQuery } from '@/lib/search/types';

const makeQuery = (overrides: Partial<SearchQuery> = {}): SearchQuery => ({
  query: '',
  locale: 'en',
  pagination: { page: 1, pageSize: 10 },
  ...overrides,
});

describe('search engine', () => {
  it('detects supported scripts and defaults to Latin', () => {
    expect(detectScript('सेवा')).toBe('Devanagari');
    expect(detectScript('தமிழ்')).toBe('Tamil');
    expect(detectScript('తెలుగు')).toBe('Telugu');
    expect(detectScript('বাংলা')).toBe('Bengali');
    expect(detectScript('ગુજરાતી')).toBe('Gujarati');
    expect(detectScript('ಕನ್ನಡ')).toBe('Kannada');
    expect(detectScript('മലയാളം')).toBe('Malayalam');
    expect(detectScript('ਪੰਜਾਬੀ')).toBe('Gurmukhi');
    expect(detectScript('ଓଡ଼ିଆ')).toBe('Odia');
    expect(detectScript('service')).toBe('Latin');
  });

  it('normalizes punctuation and expands romanized Hindi queries', () => {
    expect(normalizeQueryTokens('  Seva, AAVEDAN! ')).toEqual([
      'seva',
      'aavedan',
      'service',
      'task',
      'apply',
      'सेवा',
      'application',
      'form',
      'आवेदन',
    ]);
  });

  it('ranks relevant public results and localizes their URLs', () => {
    const response = executeSearch(makeQuery({ query: 'apply for service', locale: 'hi' }), false);

    expect(response.results[0]).toMatchObject({
      id: 'task-new-registration',
      typeLabel: 'Task',
      url: '/hi/tasks/citizen-service-registration',
    });
    expect(response.normalizedQuery).toBe('apply for service');
    expect(response.detectedScript).toBe('Latin');
    expect(response.suggestions).toBeUndefined();
  });

  it('supports keyword, excerpt, and typo-tolerant matching', () => {
    expect(executeSearch(makeQuery({ query: 'documents' }), false).results[0]?.type).toBe('help');
    expect(executeSearch(makeQuery({ query: 'certifcate' }), false).results[0]?.id).toBe(
      'task-certificate-verification'
    );
    expect(executeSearch(makeQuery({ query: 'seva' }), false).total).toBeGreaterThan(0);
  });

  it('filters results and clamps pagination values', () => {
    const response = executeSearch(
      makeQuery({
        query: 'service',
        filters: {
          type: ['task'],
          language: ['en'],
          dateRange: {
            start: new Date('2026-11-15T00:00:00.000Z'),
            end: new Date('2026-11-15T23:59:59.999Z'),
          },
        },
        pagination: { page: 20, pageSize: 100 },
      }),
      false
    );

    expect(response.pageSize).toBe(50);
    expect(response.page).toBe(1);
    expect(response.results.map((result) => result.id)).toEqual(['task-new-registration']);
    expect(
      executeSearch(makeQuery({ query: 'service', pagination: { page: 0, pageSize: 0 } }), false)
        .pageSize
    ).toBe(10);
  });

  it('keeps account results private and returns suggestions for empty results', () => {
    const accountQuery = makeQuery({ query: 'status', scope: 'account' });
    expect(executeSearch(accountQuery, false).results).toEqual([]);
    expect(
      executeSearch(accountQuery, true).results.every((result) =>
        result.url.startsWith('/en/account')
      )
    ).toBe(true);

    const empty = executeSearch(makeQuery({ query: 'no-such-record' }), false);
    expect(empty.total).toBe(0);
    expect(empty.suggestions).toEqual([
      'Apply for Citizen Service Registration',
      'Verify Digital Certificate',
      'Contact Support',
    ]);
  });
});

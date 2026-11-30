import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getVerifiedSession } from '@/lib/auth/session';
import { checkRateLimit, getClientIdentifier } from '@/lib/rate-limit';
import { executeSearch } from '@/lib/search/engine';
import type { SearchResultType, SearchScope } from '@/lib/search/types';

const searchSchema = z.object({
  query: z.string().max(200).default(''),
  locale: z.string().min(2).max(10).default('en'),
  scope: z.enum(['public', 'account']).default('public'),
  filters: z
    .object({
      type: z.array(z.enum(['task', 'help', 'trust', 'content'])).optional(),
      language: z.array(z.string()).optional(),
      dateRange: z
        .object({
          start: z.coerce.date(),
          end: z.coerce.date(),
        })
        .optional(),
    })
    .optional(),
  pagination: z
    .object({
      page: z.coerce.number().int().min(1).default(1),
      pageSize: z.coerce.number().int().min(1).max(50).default(10),
    })
    .default({ page: 1, pageSize: 10 }),
});

async function handleSearch(
  rawInput: Record<string, unknown>,
  request: Request
): Promise<NextResponse> {
  const clientId = getClientIdentifier(request);
  const rate = checkRateLimit(`search:${clientId}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many search requests. Please try again shortly.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(Math.ceil((rate.resetAt - Date.now()) / 1000)),
        },
      }
    );
  }

  const parsed = searchSchema.safeParse(rawInput);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid search parameters', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { query, locale, scope, filters, pagination } = parsed.data;

  // Verify session only when scope is 'account'; public scope requires zero auth
  let isAuthenticated = false;
  if (scope === 'account') {
    const session = await getVerifiedSession();
    if (!session) {
      return NextResponse.json(
        { error: 'Authentication required for personal record search' },
        { status: 401 }
      );
    }
    isAuthenticated = true;
  }

  const response = executeSearch(
    {
      query,
      locale,
      scope: scope as SearchScope,
      filters,
      pagination,
    },
    isAuthenticated
  );

  return NextResponse.json(response, {
    status: 200,
    headers: {
      'Cache-Control': scope === 'account' ? 'no-store' : 'public, max-age=60',
      'X-RateLimit-Remaining': String(rate.remaining),
    },
  });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const typeParam = searchParams.get('type');
  const langParam = searchParams.get('language');

  const rawInput: Record<string, unknown> = {
    query: searchParams.get('q') ?? searchParams.get('query') ?? '',
    locale: searchParams.get('locale') ?? 'en',
    scope: searchParams.get('scope') ?? 'public',
    filters: {
      ...(typeParam
        ? { type: typeParam.split(',').filter(Boolean) as SearchResultType[] }
        : {}),
      ...(langParam ? { language: langParam.split(',').filter(Boolean) } : {}),
    },
    pagination: {
      page: searchParams.get('page') ?? '1',
      pageSize: searchParams.get('pageSize') ?? '10',
    },
  };

  return handleSearch(rawInput, request);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    return handleSearch(body, request);
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }
}

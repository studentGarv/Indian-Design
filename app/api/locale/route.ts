import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supportedLocales, type SupportedLocale } from '@/lib/i18n/config';
import { checkRateLimit, getClientIdentifier } from '@/lib/rate-limit';

const localeSchema = z.object({
  locale: z.string().min(2).max(10),
});

export async function POST(request: Request) {
  const clientId = getClientIdentifier(request);
  const rate = checkRateLimit(`locale:${clientId}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: 'Too many locale update requests' },
      {
        status: 429,
        headers: {
          'Retry-After': String(Math.ceil((rate.resetAt - Date.now()) / 1000)),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = localeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid locale payload' },
      { status: 400 }
    );
  }

  const { locale } = parsed.data;
  if (!supportedLocales.includes(locale as SupportedLocale)) {
    return NextResponse.json(
      {
        error: `Unsupported locale: ${locale}`,
        supportedLocales,
      },
      { status: 400 }
    );
  }

  const response = NextResponse.json({ locale, saved: true }, { status: 200 });
  response.cookies.set('NEXT_LOCALE', locale, {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 31_536_000,
    path: '/',
    secure: process.env.NODE_ENV === 'production',
  });

  return response;
}

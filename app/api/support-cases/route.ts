import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getVerifiedSession } from '@/lib/auth/session';
import {
  createSupportCase,
  listSupportCasesForUser,
} from '@/lib/support/store';

const createCaseSchema = z.object({
  subject: z.string().trim().min(3).max(160),
  description: z.string().trim().min(10).max(4000),
  channel: z.enum(['chat', 'phone', 'email']).default('chat'),
  consentToShareContext: z.boolean().default(false),
  context: z
    .object({
      page: z.string().max(300),
      error: z.string().max(500).optional(),
      userAgent: z.string().max(300),
    })
    .optional(),
});

export async function GET() {
  const session = await getVerifiedSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const cases = listSupportCasesForUser(session.userId);
  return NextResponse.json(
    { cases },
    {
      status: 200,
      headers: { 'Cache-Control': 'no-store' },
    }
  );
}

export async function POST(request: Request) {
  const session = await getVerifiedSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = createCaseSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { subject, description, channel, consentToShareContext, context } =
    parsed.data;

  // Task context is attached ONLY when explicit user consent is true
  const created = createSupportCase({
    userId: session.userId,
    subject,
    description,
    channel,
    context: consentToShareContext ? context : undefined,
  });

  return NextResponse.json(
    { case: created },
    {
      status: 201,
      headers: { 'Cache-Control': 'no-store' },
    }
  );
}

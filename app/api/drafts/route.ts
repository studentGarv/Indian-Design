import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { getServerDraft, saveServerDraft } from '@/lib/forms/draft-store';

const createDraftSchema = z.object({
  formId: z.string().min(1),
  data: z.record(z.unknown()),
  step: z.number().int().nonnegative().optional().default(0),
});

async function getAuthenticatedUserId(): Promise<string | null> {
  try {
    const session = await getServerSession();
    const user = session?.user as { id?: string; email?: string | null } | undefined;
    return user?.id ?? user?.email ?? null;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const formId = request.nextUrl.searchParams.get('formId');
  if (!formId) {
    return NextResponse.json({ error: 'formId query parameter is required' }, { status: 400 });
  }

  const draft = getServerDraft(userId, formId);
  if (!draft) {
    return NextResponse.json({ error: 'Draft not found' }, { status: 404 });
  }

  return NextResponse.json({ draft }, { status: 200 });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const parsed = createDraftSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid draft payload', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const draft = saveServerDraft(
    userId,
    parsed.data.formId,
    parsed.data.data,
    parsed.data.step
  );

  return NextResponse.json({ draft }, { status: 201 });
}

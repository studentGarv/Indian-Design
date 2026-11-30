import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { deleteServerDraft, getServerDraft } from '@/lib/forms/draft-store';

async function getAuthenticatedUserId(): Promise<string | null> {
  try {
    const session = await getServerSession();
    const user = session?.user as { id?: string; email?: string | null } | undefined;
    return user?.id ?? user?.email ?? null;
  } catch {
    return null;
  }
}

export async function GET(
  _request: NextRequest,
  context: { params: { formId: string } }
): Promise<NextResponse> {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const draft = getServerDraft(userId, context.params.formId);
  if (!draft) {
    return NextResponse.json({ error: 'Draft not found' }, { status: 404 });
  }

  return NextResponse.json({ draft }, { status: 200 });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: { formId: string } }
): Promise<NextResponse> {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const deleted = deleteServerDraft(userId, context.params.formId);
  return NextResponse.json({ deleted }, { status: 200 });
}

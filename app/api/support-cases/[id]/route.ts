import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getVerifiedSession } from '@/lib/auth/session';
import { updateSupportCase } from '@/lib/support/store';

const patchCaseSchema = z
  .object({
    status: z.enum(['open', 'in-progress', 'resolved', 'closed']).optional(),
    message: z.string().trim().min(1).max(4000).optional(),
  })
  .refine((data) => data.status !== undefined || data.message !== undefined, {
    message: 'Either status or message must be provided',
  });

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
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

  const parsed = patchCaseSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const updated = updateSupportCase(params.id, session.userId, {
    status: parsed.data.status,
    message: parsed.data.message,
    sender: 'user',
  });

  if (!updated) {
    return NextResponse.json({ error: 'Support case not found' }, { status: 404 });
  }

  return NextResponse.json(
    { case: updated },
    {
      status: 200,
      headers: { 'Cache-Control': 'no-store' },
    }
  );
}

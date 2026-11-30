import type { Metadata } from 'next';
import { getVerifiedSession } from '@/lib/auth/session';
import { listSupportCasesForUser } from '@/lib/support/store';
import { SupportClient } from './SupportClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Support Cases',
    description: 'View your support cases, reference numbers, message history, and next steps.',
  };
}

export default async function AccountSupportPage() {
  const session = await getVerifiedSession();
  const cases = session ? listSupportCasesForUser(session.userId) : [];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-content-primary">Support Cases</h1>
        <p className="mt-1 text-sm text-content-secondary">
          Track open and resolved cases with reference numbers issued at first contact.
        </p>
      </header>
      <SupportClient initialCases={cases} />
    </div>
  );
}

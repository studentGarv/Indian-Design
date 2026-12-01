import type { Metadata } from 'next';
import Link from 'next/link';
import { getVerifiedSession } from '@/lib/auth/session';
import { listSupportCasesForUser } from '@/lib/support/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Account Overview',
    description: 'View your recent activity, active applications, and support cases.',
  };
}

export default async function AccountOverviewPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  const session = await getVerifiedSession();
  const cases = session ? listSupportCasesForUser(session.userId) : [];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-content-primary">Account Overview</h1>
        <p className="mt-1 text-sm text-content-secondary">
          Summary of your recent applications, saved records, and open support cases.
        </p>
      </header>

      <section
        aria-labelledby="recent-records-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <div className="flex items-center justify-between">
          <h2 id="recent-records-heading" className="text-lg font-semibold text-content-primary">
            Recent activity
          </h2>
          <Link
            href={`/${locale}/account/activity`}
            className="text-sm font-medium text-link underline"
          >
            View all activity
          </Link>
        </div>
        <ul className="mt-4 space-y-3 text-sm">
          <li className="flex flex-wrap items-center justify-between gap-2 rounded border border-border-default bg-bg-surface-subtle p-3">
            <div>
              <p className="font-medium text-content-primary">Citizen Service Registration</p>
              <p className="text-xs text-content-secondary">Ref: REG-2026-1042 · 18 Nov 2026</p>
            </div>
            <span className="rounded bg-pending-bg px-2.5 py-0.5 text-xs font-medium text-pending-fg">
              Under review
            </span>
          </li>
          <li className="flex flex-wrap items-center justify-between gap-2 rounded border border-border-default bg-bg-surface-subtle p-3">
            <div>
              <p className="font-medium text-content-primary">Annual Service Permit Renewal</p>
              <p className="text-xs text-content-secondary">Ref: RNW-2026-0992 · 10 Nov 2026</p>
            </div>
            <span className="rounded bg-success-bg px-2.5 py-0.5 text-xs font-medium text-success-fg">
              Completed
            </span>
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="overview-support-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <div className="flex items-center justify-between">
          <h2 id="overview-support-heading" className="text-lg font-semibold text-content-primary">
            Support cases ({cases.length})
          </h2>
          <Link
            href={`/${locale}/account/support`}
            className="text-sm font-medium text-link underline"
          >
            Manage support cases
          </Link>
        </div>
        <p className="mt-2 text-sm text-content-secondary">
          Track responses or open a new support case with a guaranteed reference number.
        </p>
      </section>
    </div>
  );
}

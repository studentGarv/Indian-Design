import type { Metadata } from 'next';
import { SecurityClient } from './SecurityClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Account Security',
    description:
      'Manage active sessions, review login history, and configure two-factor authentication.',
  };
}

export default function AccountSecurityPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-content-primary">Security &amp; Sessions</h1>
        <p className="mt-1 text-sm text-content-secondary">
          Review recent sign-ins, revoke unrecognized devices, or enable optional two-factor
          authentication.
        </p>
      </header>

      <SecurityClient />

      <section
        aria-labelledby="auth-events-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="auth-events-heading" className="text-lg font-semibold text-content-primary">
          Recent authentication events
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-content-secondary">
          <li>Signed in via password · Bengaluru, IN · Today</li>
          <li>Signed in via password · Pune, IN · 2 days ago</li>
        </ul>
      </section>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Trust, Verification & Grievance Redressal',
    description:
      'Verify official operator affiliation, review plain-language data policies, fee rules, security posture, and complaint recourse.',
  };
}

export default async function TrustPage({ params }: { params: { locale: string } }) {
  const { locale } = params;
  setRequestLocale(locale);
  const tTrust = await getTranslations('trust');

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 text-content-primary">
      <header className="border-b border-border-default pb-6">
        <h1 className="text-3xl font-bold text-content-primary">
          Trust, Verification &amp; Data Governance
        </h1>
        <p className="mt-2 text-base text-content-secondary">
          Clear, verifiable information about who operates this service, how your data is protected,
          and how to raise a complaint.
        </p>
      </header>

      <div className="mt-8 space-y-6">
        {/* 1. Operator / affiliation verification */}
        <section
          aria-labelledby="trust-operator-heading"
          className="rounded-lg border border-border-default bg-bg-surface p-6"
        >
          <h2 id="trust-operator-heading" className="text-xl font-semibold text-content-primary">
            Operator &amp; Affiliation Verification
          </h2>
          <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-medium text-content-secondary">{tTrust('regulatoryBody')}</dt>
              <dd className="mt-0.5 font-semibold text-content-primary">
                Digital Public Services Authority (India)
              </dd>
            </div>
            <div>
              <dt className="font-medium text-content-secondary">{tTrust('license')}</dt>
              <dd className="mt-0.5 font-mono font-semibold text-content-primary">
                DPSA-IN-2026-0041
              </dd>
            </div>
            <div>
              <dt className="font-medium text-content-secondary">Status</dt>
              <dd className="mt-0.5 font-semibold text-success-fg">Active &amp; Verified</dd>
            </div>
            <div>
              <dt className="font-medium text-content-secondary">Last Audit</dt>
              <dd className="mt-0.5 text-content-primary">20 November 2026</dd>
            </div>
          </dl>
        </section>

        {/* 2. Privacy & data-use plain-language explanation */}
        <section
          aria-labelledby="trust-privacy-heading"
          className="rounded-lg border border-border-default bg-bg-surface p-6"
        >
          <h2 id="trust-privacy-heading" className="text-xl font-semibold text-content-primary">
            {tTrust('privacyPolicy')} — Plain-Language Summary
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-content-secondary">
            <li>We collect only the details required to process your chosen service.</li>
            <li>
              Sensitive fields (passwords, OTPs, identity numbers, payment details) are never saved
              in browser storage.
            </li>
            <li>
              Marketing notifications are strictly opt-in, never pre-checked, and separate from
              service alerts.
            </li>
            <li>
              You can export or permanently delete your account data at any time from Account
              Privacy.
            </li>
          </ul>
        </section>

        {/* 3. Fees, eligibility, terms */}
        <section
          aria-labelledby="trust-fees-heading"
          className="rounded-lg border border-border-default bg-bg-surface p-6"
        >
          <h2 id="trust-fees-heading" className="text-xl font-semibold text-content-primary">
            Fees, Eligibility &amp; Terms
          </h2>
          <p className="mt-2 text-sm text-content-secondary">
            Every service displays its total fee (in INR), eligibility rules, and processing
            limitations before your final confirmation step.
          </p>
          <div className="mt-3">
            <Link
              href={`/${locale}/fee-schedule`}
              className="text-sm font-medium text-link underline"
            >
              View complete fee schedule
            </Link>
          </div>
        </section>

        {/* 4. Security posture & service status */}
        <section
          aria-labelledby="trust-security-heading"
          className="rounded-lg border border-border-default bg-bg-surface p-6"
        >
          <h2 id="trust-security-heading" className="text-xl font-semibold text-content-primary">
            Security Posture &amp; Service Status
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-content-secondary">
            <li>
              HTTP-only, SameSite=Strict session cookies with server-side verification on every
              account request.
            </li>
            <li>
              Strict Content Security Policy, frame protection, and no-store caching on all account
              routes.
            </li>
            <li>
              Live service health monitoring available at{' '}
              <span className="font-mono">/api/health</span>.
            </li>
          </ul>
        </section>

        {/* 5. Complaint / recourse path */}
        <section
          aria-labelledby="trust-recourse-heading"
          className="rounded-lg border border-border-default bg-bg-surface-subtle p-6"
        >
          <h2 id="trust-recourse-heading" className="text-xl font-semibold text-content-primary">
            Complaint &amp; Grievance Redressal
          </h2>
          <p className="mt-2 text-sm text-content-secondary">
            If you encounter an issue, overcharge, or accessibility barrier, you receive a trackable
            reference number at first contact.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/help`}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-5 py-2 text-sm font-medium text-content-on-primary"
            >
              Contact Help Desk
            </Link>
            <Link
              href={`/${locale}/account/support`}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-5 py-2 text-sm font-medium text-content-primary"
            >
              Track a support case
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

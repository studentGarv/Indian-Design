import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, KeyRound, MessageCircleMore, ShieldCheck } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { FestivalFrame, ScaffoldHeader, SeasonalNotice } from '@/components/design-scaffold';
import { RecoverAccessClient } from './RecoverAccessClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Recover Account Access',
    description: 'Verify your identity via email or mobile number to reset your password.',
  };
}

function sanitizeReturnUrl(raw: string | undefined, locale: string): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
    return `/${locale}/account`;
  }
  return raw;
}

export default function RecoverAccessPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { returnUrl?: string };
}) {
  setRequestLocale(params.locale);
  const safeReturnUrl = sanitizeReturnUrl(searchParams.returnUrl, params.locale);

  return (
    <div className="scaffold-page auth-page auth-page--recovery">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={params.locale} />

      <main id="main-content" className="auth-main" data-header-variant="task-focused">
        <div className="scaffold-container auth-layout">
          <section className="auth-story" aria-labelledby="recovery-story-heading">
            <Link
              href={`/${params.locale}/sign-in?returnUrl=${encodeURIComponent(safeReturnUrl)}`}
              className="auth-back-link"
            >
              <ArrowLeft aria-hidden="true" size={17} /> Back to sign in
            </Link>
            <p className="scaffold-eyebrow">Recovery · calm, clear, secure</p>
            <h1 id="recovery-story-heading">
              Find your way
              <em>back in safely.</em>
            </h1>
            <p className="auth-story__lede">
              A guided recovery pattern designed for stressful moments: identify the account, verify
              possession, then choose a fresh password.
            </p>

            <div className="auth-recovery-path" aria-label="Recovery journey overview">
              <div>
                <span>१</span>
                <p>
                  <strong>Identify</strong>
                  Email or mobile
                </p>
              </div>
              <div>
                <span>२</span>
                <p>
                  <strong>Verify</strong>
                  One-time code
                </p>
              </div>
              <div>
                <span>३</span>
                <p>
                  <strong>Renew</strong>
                  New password
                </p>
              </div>
            </div>

            <ul className="auth-trust-list" aria-label="Recovery safeguards">
              <li>
                <BadgeCheck aria-hidden="true" />
                <span>
                  <strong>No account disclosure</strong>
                  The same response is used whether an account exists or not.
                </span>
              </li>
              <li>
                <MessageCircleMore aria-hidden="true" />
                <span>
                  <strong>One code, one field</strong>
                  Codes can be pasted or filled by the phone without jumping across boxes.
                </span>
              </li>
              <li>
                <ShieldCheck aria-hidden="true" />
                <span>
                  <strong>Sensitive details stay temporary</strong>
                  Passwords and verification codes are never saved as drafts.
                </span>
              </li>
            </ul>
          </section>

          <section
            className="auth-card auth-card--recovery"
            aria-labelledby="recover-access-heading"
          >
            <div className="auth-card__topline">
              <span className="auth-card__icon" aria-hidden="true">
                <KeyRound size={22} />
              </span>
              <span>Guided account recovery</span>
            </div>
            <h2 id="recover-access-heading">Recover account access</h2>
            <p className="auth-card__intro">
              Complete each stage below. You can return to the previous step without starting over.
            </p>

            <RecoverAccessClient locale={params.locale} returnUrl={safeReturnUrl} />
          </section>
        </div>
      </main>
    </div>
  );
}

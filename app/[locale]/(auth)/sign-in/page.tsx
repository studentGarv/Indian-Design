import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Languages, LifeBuoy, LockKeyhole, ShieldCheck } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { FestivalFrame, ScaffoldHeader, SeasonalNotice } from '@/components/design-scaffold';
import { SignInClient } from './SignInClient';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Sign in',
    description: 'Sign in securely to access your saved applications, records, and support cases.',
  };
}

function sanitizeReturnUrl(raw: string | undefined, locale: string): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) {
    return `/${locale}/account`;
  }
  return raw;
}

export default function SignInPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { returnUrl?: string };
}) {
  setRequestLocale(params.locale);
  const safeReturnUrl = sanitizeReturnUrl(searchParams.returnUrl, params.locale);

  return (
    <div className="scaffold-page auth-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={params.locale} />

      <main id="main-content" className="auth-main" data-header-variant="task-focused">
        <div className="scaffold-container auth-layout">
          <section className="auth-story" aria-labelledby="auth-story-heading">
            <Link href={`/${params.locale}`} className="auth-back-link">
              <ArrowLeft aria-hidden="true" size={17} /> Back to the scaffold
            </Link>
            <p className="scaffold-eyebrow">Private services · protected access</p>
            <h1 id="auth-story-heading">
              Your records stay
              <em>in your hands.</em>
            </h1>
            <p className="auth-story__lede">
              Sign in only when you need saved applications, account settings, or support cases.
              Public services and guidance remain open without an account.
            </p>

            <div className="auth-script-seal" aria-hidden="true">
              <span lang="hi">विश्वास</span>
              <span lang="bn">ভরসা</span>
              <strong>इ</strong>
              <span lang="ta">நம்பிக்கை</span>
              <span lang="pa">ਭਰੋਸਾ</span>
            </div>

            <ul className="auth-trust-list" aria-label="Account access principles">
              <li>
                <ShieldCheck aria-hidden="true" />
                <span>
                  <strong>Identity before records</strong>
                  Personal information appears only after verification.
                </span>
              </li>
              <li>
                <Languages aria-hidden="true" />
                <span>
                  <strong>Built for Indian scripts</strong>
                  Email, mobile, and support journeys share one adaptable pattern.
                </span>
              </li>
              <li>
                <LifeBuoy aria-hidden="true" />
                <span>
                  <strong>Recovery without guesswork</strong>
                  Clear steps help you regain access safely.
                </span>
              </li>
            </ul>
          </section>

          <section className="auth-card" aria-labelledby="sign-in-heading">
            <div className="auth-card__topline">
              <span className="auth-card__icon" aria-hidden="true">
                <LockKeyhole size={22} />
              </span>
              <span>Secure account access</span>
            </div>
            <h2 id="sign-in-heading">Sign in to your account</h2>
            <p className="auth-card__intro">
              Use the email address or mobile number registered with your account.
            </p>

            <SignInClient locale={params.locale} returnUrl={safeReturnUrl} />

            <div className="auth-safety-note" role="note" aria-label="Sign-in safety reminder">
              <ShieldCheck aria-hidden="true" size={20} />
              <p>
                <strong>Keep your account safe.</strong> We will never ask for your full password or
                one-time code by phone, message, or email.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

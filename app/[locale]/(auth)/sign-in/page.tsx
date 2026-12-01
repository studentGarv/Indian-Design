import type { Metadata } from 'next';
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
  const safeReturnUrl = sanitizeReturnUrl(searchParams.returnUrl, params.locale);

  return (
    <main
      id="main-content"
      className="mx-auto max-w-md px-4 py-10 text-content-primary"
      data-header-variant="task-focused"
    >
      <section className="rounded-lg border border-border-default bg-bg-surface p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-content-primary">Sign in to your account</h1>
        <p className="mt-2 rounded-md bg-bg-surface-subtle p-3 text-sm text-content-secondary">
          <strong>Why sign in is required:</strong> Accessing personal application records, security
          settings, and support cases requires verifying your identity.
        </p>

        <div className="mt-6">
          <SignInClient locale={params.locale} returnUrl={safeReturnUrl} />
        </div>
      </section>
    </main>
  );
}

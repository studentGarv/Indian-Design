import type { Metadata } from 'next';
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
  const safeReturnUrl = sanitizeReturnUrl(searchParams.returnUrl, params.locale);

  return (
    <main
      id="main-content"
      className="mx-auto max-w-md px-4 py-10 text-content-primary"
      data-header-variant="task-focused"
    >
      <section className="rounded-lg border border-border-default bg-bg-surface p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-content-primary">Recover account access</h1>
        <p className="mt-2 text-sm text-content-secondary">
          Verify your registered email address or mobile number to set a new password.
        </p>

        <div className="mt-6">
          <RecoverAccessClient locale={params.locale} returnUrl={safeReturnUrl} />
        </div>
      </section>
    </main>
  );
}

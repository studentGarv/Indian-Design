import type { ReactNode } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getVerifiedSession } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export default async function AccountLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  setRequestLocale(locale);
  const session = await getVerifiedSession();

  if (!session) {
    redirect(`/${locale}/sign-in?returnUrl=${encodeURIComponent(`/${locale}/account`)}`);
  }

  const navItems = [
    { label: 'Overview', href: `/${locale}/account` },
    { label: 'Activity & Records', href: `/${locale}/account/activity` },
    { label: 'Security', href: `/${locale}/account/security` },
    { label: 'Privacy & Data', href: `/${locale}/account/privacy` },
    { label: 'Preferences', href: `/${locale}/account/preferences` },
    { label: 'Support Cases', href: `/${locale}/account/support` },
  ];

  return (
    <main
      id="main-content"
      className="mx-auto max-w-6xl px-4 py-8 text-content-primary"
      data-header-variant="authenticated"
    >
      {/* AccountOverviewBanner */}
      <section
        aria-label="Account summary"
        className="mb-6 rounded-lg border border-border-default bg-bg-surface p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-content-secondary">
              Signed in account
            </p>
            <p className="mt-1 text-lg font-semibold text-content-primary">{session.name}</p>
            <p className="text-sm text-content-secondary">{session.email}</p>
          </div>
          <Link
            href={`/api/auth/signout?callbackUrl=/${locale}`}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
          >
            Sign out
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* AccountNav */}
        <nav aria-label="Account sections" className="lg:col-span-1">
          <ul className="flex flex-wrap gap-2 lg:flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 w-full items-center rounded-md border border-border-default bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">{children}</div>
      </div>
    </main>
  );
}

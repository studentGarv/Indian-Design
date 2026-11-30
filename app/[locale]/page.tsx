import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getVerifiedSession } from '@/lib/auth/session';
import { getTasksSortedByFrequency } from '@/lib/data/tasks';

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'common' });
  return {
    title: t('siteName'),
    description:
      'Complete essential public services online in your preferred language with transparent fees and step-by-step guidance.',
  };
}

export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  setRequestLocale(locale);
  const tCommon = await getTranslations('common');
  const tTrust = await getTranslations('trust');
  const tHelp = await getTranslations('help');
  const session = await getVerifiedSession();

  // Maximum 5-6 task shortcuts ordered by task frequency data
  const topTasks = getTasksSortedByFrequency(6);
  const primaryTask = topTasks[0];

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 text-content-primary">
      {/* Above-the-fold H1 + primary validated task entry */}
      <section
        aria-labelledby="home-purpose-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6 md:p-8"
      >
        <h1 id="home-purpose-heading" className="text-3xl font-bold text-content-primary md:text-4xl">
          {tCommon('siteName')} — Public Services Portal
        </h1>
        <p className="mt-3 max-w-2xl text-base text-content-secondary">
          Complete verified citizen services, check certificate status, and track your requests in 10 Indian languages with clear fees upfront.
        </p>
        {primaryTask ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={`/${locale}/tasks/${primaryTask.slug}`}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-6 py-3 text-base font-medium text-content-on-primary hover:bg-action-primary-hover"
            >
              Start: {primaryTask.title}
            </Link>
            <Link
              href={`/${locale}/tasks`}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-5 py-3 text-base font-medium text-content-primary hover:bg-bg-surface-subtle"
            >
              Browse all services
            </Link>
          </div>
        ) : null}
      </section>

      {/* Conditional Resume-existing-task section for authenticated users */}
      {session ? (
        <section
          aria-labelledby="resume-task-heading"
          className="mt-6 rounded-lg border border-border-strong bg-info-bg p-5 text-info-fg"
        >
          <h2 id="resume-task-heading" className="text-lg font-semibold">
            Welcome back, {session.name} — Resume your existing task
          </h2>
          <p className="mt-1 text-sm">
            Application #REG-2026-1042 (Citizen Service Registration) is saved and ready to continue.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/account/activity`}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover"
            >
              View my activity
            </Link>
          </div>
        </section>
      ) : null}

      {/* Top 5-6 task shortcuts ordered by task frequency */}
      <section aria-labelledby="frequent-tasks-heading" className="mt-10">
        <h2 id="frequent-tasks-heading" className="text-2xl font-semibold text-content-primary">
          Most requested services
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {topTasks.map((task) => (
            <article
              key={task.slug}
              className="flex flex-col justify-between rounded-lg border border-border-default bg-bg-surface p-5"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-content-secondary">
                  {task.category} · {task.estimatedTime}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-content-primary">
                  <Link href={`/${locale}/tasks/${task.slug}`} className="hover:underline">
                    {task.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-content-secondary">{task.shortDescription}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border-default pt-3 text-sm">
                <span className="font-medium text-content-primary">
                  {task.feeInr === 0 ? 'Free (₹0)' : `Fee: ₹${task.feeInr}`}
                </span>
                <Link
                  href={`/${locale}/tasks/${task.slug}`}
                  className="inline-flex min-h-11 items-center font-medium text-link underline"
                >
                  Open service
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Verifiable TrustIndicator section */}
      <section
        aria-labelledby="trust-summary-heading"
        className="mt-10 rounded-lg border border-border-default bg-bg-surface-subtle p-6"
      >
        <h2 id="trust-summary-heading" className="text-xl font-semibold text-content-primary">
          {tTrust('verifiedBy', { authority: 'Digital Public Services Authority' })}
        </h2>
        <p className="mt-2 text-sm text-content-secondary">
          {tTrust('license')}: DPSA-IN-2026-0041 · {tTrust('lastReviewed', { date: '20 Nov 2026' })}
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link
            href={`/${locale}/trust`}
            className="inline-flex min-h-11 items-center text-sm font-medium text-link underline"
          >
            {tTrust('verifyLicense')} &amp; governance details
          </Link>
        </div>
      </section>

      {/* Collapsed-by-default requirements / how-it-works ContentSection */}
      <section aria-labelledby="how-it-works-heading" className="mt-10">
        <details className="rounded-lg border border-border-default bg-bg-surface p-5">
          <summary
            id="how-it-works-heading"
            className="cursor-pointer text-lg font-semibold text-content-primary"
          >
            How it works &amp; document requirements (click to expand)
          </summary>
          <div className="mt-4 space-y-2 text-sm text-content-secondary">
            <p>1. Select your service and review eligibility, fees, and timelines upfront.</p>
            <p>2. Complete the guided form. Non-sensitive fields auto-save as you go.</p>
            <p>3. Receive an instant trackable reference number upon submission.</p>
          </div>
        </details>
      </section>

      {/* HelpContactModule */}
      <section
        aria-labelledby="help-contact-heading"
        className="mt-10 rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="help-contact-heading" className="text-xl font-semibold text-content-primary">
          {tHelp('stillNeedHelp')}
        </h2>
        <p className="mt-2 text-sm text-content-secondary">
          {tTrust('availability', { days: 'Mon–Sat', hours: '9:00 AM – 6:00 PM IST' })} ·{' '}
          {tTrust('phone')}: 1800-11-0042 (Toll-free)
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={`/${locale}/help`}
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
          >
            {tHelp('contactSupport')}
          </Link>
        </div>
      </section>
    </main>
  );
}

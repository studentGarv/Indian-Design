import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SERVICE_TASKS, getTaskBySlug } from '@/lib/data/tasks';
import { supportedLocales } from '@/lib/i18n/config';
import { TaskActionClient } from './TaskActionClient';

export const revalidate = 3600;

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    SERVICE_TASKS.map((task) => ({ locale, taskSlug: task.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { taskSlug: string };
}): Promise<Metadata> {
  const task = getTaskBySlug(params.taskSlug);
  if (!task) {
    return { title: 'Service Not Found' };
  }
  return {
    title: task.title,
    description: task.shortDescription,
  };
}

export default async function TaskDetailPage({
  params,
}: {
  params: { locale: string; taskSlug: string };
}) {
  const { locale, taskSlug } = params;
  setRequestLocale(locale);
  const task = getTaskBySlug(taskSlug);
  if (!task) {
    notFound();
  }

  const tNav = await getTranslations('nav');
  const tTrust = await getTranslations('trust');
  const tHelp = await getTranslations('help');
  const relatedTasks = task.relatedSlugs
    .map((slug) => getTaskBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 text-content-primary">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-content-secondary">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${locale}`} className="text-link underline">
              {tNav('home')}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/${locale}/tasks`} className="text-link underline">
              {tNav('tasks')}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-content-primary">
            {task.title}
          </li>
        </ol>
      </nav>

      <header className="border-b border-border-default pb-6">
        <p className="text-xs font-medium uppercase tracking-wide text-content-secondary">
          {task.category} · Estimated time: {task.estimatedTime}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-content-primary">{task.title}</h1>
        <p className="mt-2 text-base text-content-secondary">{task.shortDescription}</p>
      </header>

      {/* Decision-time transparency: PricingBlock, Eligibility, Terms, Limitations BEFORE final action */}
      <section aria-labelledby="transparency-heading" className="mt-8 space-y-6">
        <h2 id="transparency-heading" className="text-2xl font-semibold text-content-primary">
          Fees, eligibility, and terms
        </h2>

        <div className="rounded-lg border border-border-default bg-bg-surface p-5">
          <h3 className="text-lg font-semibold text-content-primary">Fee breakdown</h3>
          <p className="mt-1 text-2xl font-bold text-content-primary">
            {task.feeInr === 0 ? '₹0 (Free)' : `₹${task.feeInr}`}
          </p>
          <p className="mt-1 text-sm text-content-secondary">{task.feeNotes}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-border-default bg-bg-surface p-5">
            <h3 className="text-lg font-semibold text-content-primary">Eligibility</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-content-secondary">
              {task.eligibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border-default bg-bg-surface p-5">
            <h3 className="text-lg font-semibold text-content-primary">Required documents</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-content-secondary">
              {task.requiredDocuments.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-lg border border-border-default bg-bg-surface-subtle p-5">
          <h3 className="text-base font-semibold text-content-primary">Terms &amp; limitations</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-content-secondary">
            {task.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
            {task.limitations.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dynamic Client island for task form initiation */}
      <section aria-labelledby="start-task-heading" className="mt-8">
        <h2 id="start-task-heading" className="sr-only">
          Start service
        </h2>
        <TaskActionClient taskTitle={task.title} feeInr={task.feeInr} />
      </section>

      {/* TrustIndicator */}
      <section
        aria-labelledby="task-trust-heading"
        className="mt-8 rounded-lg border border-border-default bg-bg-surface-subtle p-5"
      >
        <h2 id="task-trust-heading" className="text-lg font-semibold text-content-primary">
          {tTrust('verifiedBy', { authority: 'Digital Public Services Authority' })}
        </h2>
        <p className="mt-1 text-sm text-content-secondary">
          {tTrust('license')}: DPSA-IN-2026-0041 ·{' '}
          <Link href={`/${locale}/trust`} className="text-link underline">
            {tTrust('verifyLicense')}
          </Link>
        </p>
      </section>

      {/* FAQAccordion */}
      <section aria-labelledby="task-faq-heading" className="mt-8">
        <h2 id="task-faq-heading" className="text-xl font-semibold text-content-primary">
          {tHelp('faqTitle')}
        </h2>
        <div className="mt-4 space-y-3">
          {task.faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-lg border border-border-default bg-bg-surface p-4"
            >
              <summary className="cursor-pointer font-medium text-content-primary">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm text-content-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related content cards */}
      {relatedTasks.length > 0 ? (
        <section aria-labelledby="related-tasks-heading" className="mt-10">
          <h2 id="related-tasks-heading" className="text-xl font-semibold text-content-primary">
            Related services
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {relatedTasks.map((rel) => (
              <article
                key={rel.slug}
                className="rounded-lg border border-border-default bg-bg-surface p-5"
              >
                <h3 className="text-base font-semibold text-content-primary">
                  <Link href={`/${locale}/tasks/${rel.slug}`} className="text-link underline">
                    {rel.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-content-secondary">{rel.shortDescription}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {/* HelpContactModule */}
      <section
        aria-labelledby="task-help-heading"
        className="mt-10 rounded-lg border border-border-default bg-bg-surface p-5"
      >
        <h2 id="task-help-heading" className="text-lg font-semibold text-content-primary">
          {tHelp('stillNeedHelp')}
        </h2>
        <p className="mt-1 text-sm text-content-secondary">
          {tTrust('phone')}: 1800-11-0042 ·{' '}
          <Link href={`/${locale}/help`} className="text-link underline">
            {tHelp('contactSupport')}
          </Link>
        </p>
      </section>
    </main>
  );
}

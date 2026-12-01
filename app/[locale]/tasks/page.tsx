import type { Metadata } from 'next';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import { SERVICE_TASKS } from '@/lib/data/tasks';
import { TasksFiltersClient } from './TasksFiltersClient';

interface TasksSearchParams {
  category?: string;
  fee?: string;
  sort?: string;
  page?: string;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: TasksSearchParams;
}): Promise<Metadata> {
  const categoryPart =
    searchParams.category && searchParams.category !== 'all' ? ` — ${searchParams.category}` : '';
  return {
    title: `Public Services${categoryPart}`,
    description:
      'Browse and filter all public citizen services, verification tools, and renewal workflows.',
  };
}

const PAGE_SIZE = 4;

export default function TasksListingPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: TasksSearchParams;
}) {
  const { locale } = params;
  setRequestLocale(locale);
  const activeCategory = searchParams.category || 'all';
  const activeFee = searchParams.fee || 'all';
  const activeSort = searchParams.sort || 'popular';
  const currentPage = Math.max(1, Number.parseInt(searchParams.page || '1', 10) || 1);

  const categories = Array.from(new Set(SERVICE_TASKS.map((t) => t.category)));

  let filtered = [...SERVICE_TASKS];
  if (activeCategory !== 'all') {
    filtered = filtered.filter((t) => t.category === activeCategory);
  }
  if (activeFee === 'free') {
    filtered = filtered.filter((t) => t.feeInr === 0);
  } else if (activeFee === 'paid') {
    filtered = filtered.filter((t) => t.feeInr > 0);
  }

  if (activeSort === 'title') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (activeSort === 'fee-asc') {
    filtered.sort((a, b) => a.feeInr - b.feeInr);
  } else {
    filtered.sort((a, b) => a.frequencyRank - b.frequencyRank);
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedTasks = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function buildPageHref(pageNum: number) {
    const qp = new URLSearchParams();
    if (activeCategory !== 'all') qp.set('category', activeCategory);
    if (activeFee !== 'all') qp.set('fee', activeFee);
    if (activeSort !== 'popular') qp.set('sort', activeSort);
    if (pageNum > 1) qp.set('page', String(pageNum));
    const qs = qp.toString();
    return qs ? `/${locale}/tasks?${qs}` : `/${locale}/tasks`;
  }

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 text-content-primary">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-content-primary">All Public Services</h1>
        <p className="mt-2 text-base text-content-secondary">
          Showing {filtered.length} service{filtered.length === 1 ? '' : 's'}
          {activeCategory !== 'all' ? ` in ${activeCategory}` : ''}.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <TasksFiltersClient
            categories={categories}
            activeCategory={activeCategory}
            activeSort={activeSort}
            activeFeeFilter={activeFee}
          />
        </div>

        <section aria-label="Service results" className="lg:col-span-3">
          {pagedTasks.length === 0 ? (
            <div className="rounded-lg border border-border-default bg-bg-surface p-8 text-center">
              <h2 className="text-xl font-semibold text-content-primary">
                No services match your filters
              </h2>
              <p className="mt-2 text-sm text-content-secondary">
                Try clearing one or more filters, or visit the Help Center for assistance.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <Link
                  href={`/${locale}/tasks`}
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary"
                >
                  Reset all filters
                </Link>
                <Link
                  href={`/${locale}/help`}
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary"
                >
                  Contact support
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {pagedTasks.map((task) => (
                <article
                  key={task.slug}
                  className="rounded-lg border border-border-default bg-bg-surface p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-content-secondary">
                        {task.category} · {task.estimatedTime}
                      </p>
                      <h2 className="mt-1 text-xl font-semibold text-content-primary">
                        <Link href={`/${locale}/tasks/${task.slug}`} className="hover:underline">
                          {task.title}
                        </Link>
                      </h2>
                    </div>
                    <span className="rounded bg-bg-surface-subtle px-3 py-1 text-sm font-medium text-content-primary">
                      {task.feeInr === 0 ? 'Free (₹0)' : `₹${task.feeInr}`}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-content-secondary">{task.shortDescription}</p>
                  <div className="mt-4">
                    <Link
                      href={`/${locale}/tasks/${task.slug}`}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-link underline"
                    >
                      View eligibility &amp; start
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 ? (
            <nav
              aria-label="Pagination"
              className="mt-8 flex items-center justify-between border-t border-border-default pt-4"
            >
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                  const isCurrent = pageNum === safePage;
                  return (
                    <Link
                      key={pageNum}
                      href={buildPageHref(pageNum)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border px-3 text-sm font-medium ${
                        isCurrent
                          ? 'border-action-primary bg-action-primary text-content-on-primary'
                          : 'border-border-default bg-bg-surface text-content-primary hover:bg-bg-surface-subtle'
                      }`}
                    >
                      {pageNum}
                    </Link>
                  );
                })}
              </div>
              <p className="text-sm text-content-secondary">
                Page {safePage} of {totalPages}
              </p>
            </nav>
          ) : null}
        </section>
      </div>
    </main>
  );
}

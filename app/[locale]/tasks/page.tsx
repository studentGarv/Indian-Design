import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock3, FileCheck2, IndianRupee, Search } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { FestivalFrame, ScaffoldHeader, SeasonalNotice } from '@/components/design-scaffold';
import { SERVICE_TASKS } from '@/lib/data/tasks';
import { TasksFiltersClient } from './TasksFiltersClient';

interface TasksSearchParams {
  q?: string;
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
      'Find and start public service registrations, verification tools, renewals, and certificates.',
  };
}

const PAGE_SIZE = 4;

function categoryClass(category: string) {
  return `service-card--${category.toLowerCase()}`;
}

export default function TasksListingPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: TasksSearchParams;
}) {
  const { locale } = params;
  setRequestLocale(locale);
  const activeQuery = searchParams.q?.trim() || '';
  const activeCategory = searchParams.category || 'all';
  const activeFee = searchParams.fee || 'all';
  const activeSort = searchParams.sort || 'popular';
  const currentPage = Math.max(1, Number.parseInt(searchParams.page || '1', 10) || 1);

  const categories = Array.from(new Set(SERVICE_TASKS.map((task) => task.category)));

  let filtered = [...SERVICE_TASKS];
  if (activeQuery) {
    const normalizedQuery = activeQuery.toLocaleLowerCase(locale);
    filtered = filtered.filter((task) =>
      [task.title, task.shortDescription, task.category].some((value) =>
        value.toLocaleLowerCase(locale).includes(normalizedQuery)
      )
    );
  }
  if (activeCategory !== 'all') {
    filtered = filtered.filter((task) => task.category === activeCategory);
  }
  if (activeFee === 'free') {
    filtered = filtered.filter((task) => task.feeInr === 0);
  } else if (activeFee === 'paid') {
    filtered = filtered.filter((task) => task.feeInr > 0);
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
  const freeServiceCount = SERVICE_TASKS.filter((task) => task.feeInr === 0).length;

  function buildPageHref(pageNum: number) {
    const query = new URLSearchParams();
    if (activeQuery) query.set('q', activeQuery);
    if (activeCategory !== 'all') query.set('category', activeCategory);
    if (activeFee !== 'all') query.set('fee', activeFee);
    if (activeSort !== 'popular') query.set('sort', activeSort);
    if (pageNum > 1) query.set('page', String(pageNum));
    const queryString = query.toString();
    return queryString ? `/${locale}/tasks?${queryString}` : `/${locale}/tasks`;
  }

  return (
    <div className="scaffold-page service-page">
      <FestivalFrame />
      <SeasonalNotice />
      <ScaffoldHeader locale={locale} />

      <main id="main-content" className="service-main">
        <header className="scaffold-container service-hero">
          <div className="service-hero__copy">
            <p className="scaffold-eyebrow">Public service journey</p>
            <h1>
              Find your service.
              <em>Know what comes next.</em>
            </h1>
            <p className="service-hero__lede">
              Search registrations, certificates, renewals, and verification services. Every route
              shows its time, fee, eligibility, and documents before you begin.
            </p>
            <a className="service-hero__search-link" href="#service-finder">
              <Search aria-hidden="true" size={18} /> Find a service
            </a>
          </div>

          <figure className="service-script-board" aria-labelledby="service-script-caption">
            <div className="service-script-board__words" aria-hidden="true">
              <span lang="hi">सेवा</span>
              <span lang="bn">সেবা</span>
              <span lang="ta">சேவை</span>
              <span lang="gu">સેવા</span>
            </div>
            <div className="service-script-board__facts">
              <span>
                <strong>{SERVICE_TASKS.length}</strong> live examples
              </span>
              <span>
                <strong>{freeServiceCount}</strong> free services
              </span>
              <span>
                <strong>3</strong> clear stages
              </span>
            </div>
            <figcaption id="service-script-caption">
              One dependable path, designed to work across Indian scripts and contexts.
            </figcaption>
          </figure>
        </header>

        <section
          id="service-finder"
          className="service-finder"
          aria-labelledby="service-results-title"
        >
          <div className="scaffold-container service-finder__layout">
            <TasksFiltersClient
              categories={categories}
              activeQuery={activeQuery}
              activeCategory={activeCategory}
              activeSort={activeSort}
              activeFeeFilter={activeFee}
            />

            <div className="service-results">
              <div className="service-results__head">
                <div>
                  <p className="service-results__kicker">Available now</p>
                  <h2 id="service-results-title">
                    {filtered.length} service{filtered.length === 1 ? '' : 's'} found
                  </h2>
                </div>
                <p aria-live="polite">
                  {activeQuery ? `Results for “${activeQuery}”` : 'Browse all public services'}
                  {activeCategory !== 'all' ? ` · ${activeCategory}` : ''}
                </p>
              </div>

              {pagedTasks.length === 0 ? (
                <div className="service-empty">
                  <span aria-hidden="true">शून्य</span>
                  <h3>No services match these filters</h3>
                  <p>Try a broader search or clear the filters to see every available service.</p>
                  <div>
                    <Link
                      className="service-button service-button--primary"
                      href={`/${locale}/tasks`}
                    >
                      Reset all filters
                    </Link>
                    <Link className="service-button" href={`/${locale}/help`}>
                      Get help
                    </Link>
                  </div>
                </div>
              ) : (
                <ol className="service-list">
                  {pagedTasks.map((task, index) => (
                    <li key={task.slug}>
                      <article className={`service-card ${categoryClass(task.category)}`}>
                        <div className="service-card__index" aria-hidden="true">
                          {String((safePage - 1) * PAGE_SIZE + index + 1).padStart(2, '0')}
                        </div>
                        <div className="service-card__body">
                          <p className="service-card__category">{task.category}</p>
                          <h3>
                            <Link href={`/${locale}/tasks/${task.slug}`}>{task.title}</Link>
                          </h3>
                          <p className="service-card__description">{task.shortDescription}</p>
                          <dl className="service-card__facts">
                            <div>
                              <dt>
                                <Clock3 aria-hidden="true" size={16} /> Time
                              </dt>
                              <dd>{task.estimatedTime}</dd>
                            </div>
                            <div>
                              <dt>
                                <IndianRupee aria-hidden="true" size={16} /> Fee
                              </dt>
                              <dd>{task.feeInr === 0 ? 'Free' : `₹${task.feeInr}`}</dd>
                            </div>
                            <div>
                              <dt>
                                <FileCheck2 aria-hidden="true" size={16} /> Documents
                              </dt>
                              <dd>{task.requiredDocuments.length}</dd>
                            </div>
                          </dl>
                        </div>
                        <Link
                          className="service-card__action"
                          href={`/${locale}/tasks/${task.slug}`}
                        >
                          Check eligibility <ArrowRight aria-hidden="true" size={18} />
                        </Link>
                      </article>
                    </li>
                  ))}
                </ol>
              )}

              {totalPages > 1 ? (
                <nav aria-label="Service result pages" className="service-pagination">
                  <p>
                    Page {safePage} of {totalPages}
                  </p>
                  <div>
                    {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => {
                      const isCurrent = pageNum === safePage;
                      return (
                        <Link
                          key={pageNum}
                          href={buildPageHref(pageNum)}
                          aria-current={isCurrent ? 'page' : undefined}
                        >
                          <span className="sr-only">Page </span>
                          {pageNum}
                        </Link>
                      );
                    })}
                  </div>
                </nav>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <footer className="scaffold-footer">
        <div className="scaffold-container scaffold-footer__inner">
          <p>Public-service examples built from the same accessible scaffold components.</p>
          <span>स्पष्ट · Clear · தெளிவு</span>
        </div>
      </footer>
    </div>
  );
}

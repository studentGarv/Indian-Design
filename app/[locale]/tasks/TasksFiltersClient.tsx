'use client';

import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

interface TasksFiltersClientProps {
  categories: string[];
  activeQuery: string;
  activeCategory: string;
  activeSort: string;
  activeFeeFilter: string;
}

export function TasksFiltersClient({
  categories,
  activeQuery,
  activeCategory,
  activeSort,
  activeFeeFilter,
}: TasksFiltersClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState(activeQuery);
  const [category, setCategory] = useState(activeCategory);
  const [fee, setFee] = useState(activeFeeFilter);
  const [sort, setSort] = useState(activeSort);

  useEffect(() => {
    setQuery(activeQuery);
    setCategory(activeCategory);
    setFee(activeFeeFilter);
    setSort(activeSort);
  }, [activeCategory, activeFeeFilter, activeQuery, activeSort]);

  const activeFilterCount = [
    activeQuery,
    activeCategory !== 'all',
    activeFeeFilter !== 'all',
  ].filter(Boolean).length;

  function applyFilters(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (category !== 'all') next.set('category', category);
    if (fee !== 'all') next.set('fee', fee);
    if (sort !== 'popular') next.set('sort', sort);
    const queryString = next.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
    setMobileOpen(false);
  }

  function clearFilters() {
    setQuery('');
    setCategory('all');
    setFee('all');
    setSort('popular');
    router.push(pathname);
    setMobileOpen(false);
  }

  return (
    <div className="service-filters">
      <button
        type="button"
        className="service-filters__toggle"
        aria-expanded={mobileOpen}
        aria-controls="service-filter-panel"
        onClick={() => setMobileOpen((current) => !current)}
      >
        <SlidersHorizontal aria-hidden="true" size={18} />
        Search &amp; filters
        {activeFilterCount > 0 ? <span>{activeFilterCount}</span> : null}
      </button>

      <div
        id="service-filter-panel"
        className={`service-filters__panel${mobileOpen ? ' is-open' : ''}`}
      >
        <div className="service-filters__heading">
          <div>
            <p>सेवा खोजें</p>
            <h2>Find a service</h2>
          </div>
          <button
            type="button"
            className="service-filters__close"
            aria-label="Close service filters"
            onClick={() => setMobileOpen(false)}
          >
            <X aria-hidden="true" size={19} />
          </button>
        </div>

        <search>
          <form action={pathname} method="get" onSubmit={applyFilters}>
            <div className="service-search-field">
              <label htmlFor="service-query">Service name or keyword</label>
              <div>
                <Search aria-hidden="true" size={18} />
                <input
                  id="service-query"
                  name="q"
                  type="search"
                  value={query}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="search"
                  placeholder="e.g. certificate"
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </div>

            <fieldset className="service-filter-group">
              <legend>Service type</legend>
              <div className="service-filter-options">
                {['all', ...categories].map((option) => (
                  <label key={option}>
                    <input
                      type="radio"
                      name="category"
                      value={option}
                      checked={category === option}
                      onChange={(event) => setCategory(event.target.value)}
                    />
                    <span>{option === 'all' ? 'All services' : option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="service-filter-group">
              <legend>Fee</legend>
              <div className="service-filter-options service-filter-options--compact">
                {[
                  ['all', 'Any fee'],
                  ['free', 'Free'],
                  ['paid', 'Paid'],
                ].map(([value, label]) => (
                  <label key={value}>
                    <input
                      type="radio"
                      name="fee"
                      value={value}
                      checked={fee === value}
                      onChange={(event) => setFee(event.target.value)}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="service-sort-field">
              <label htmlFor="service-sort">Sort results</label>
              <select
                id="service-sort"
                name="sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="popular">Most requested</option>
                <option value="title">Alphabetical (A–Z)</option>
                <option value="fee-asc">Fee: low to high</option>
              </select>
            </div>

            <div className="service-filter-actions">
              <button className="service-button service-button--primary" type="submit">
                Show services
              </button>
              <button className="service-filter-clear" type="button" onClick={clearFilters}>
                Clear all
              </button>
            </div>
          </form>
        </search>
      </div>
    </div>
  );
}

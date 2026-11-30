'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface TasksFiltersClientProps {
  categories: string[];
  activeCategory: string;
  activeSort: string;
  activeFeeFilter: string;
}

export function TasksFiltersClient({
  categories,
  activeCategory,
  activeSort,
  activeFeeFilter,
}: TasksFiltersClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  function updateParams(updates: Record<string, string>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === 'all') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    // Reset to page 1 when filters change
    if (!('page' in updates)) {
      next.delete('page');
    }
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function clearFilters() {
    router.push(pathname);
    setMobileOpen(false);
  }

  const filterControls = (
    <div className="space-y-4">
      <div>
        <label htmlFor="filter-category" className="block text-sm font-medium text-content-primary">
          Category
        </label>
        <select
          id="filter-category"
          value={activeCategory}
          onChange={(e) => updateParams({ category: e.target.value })}
          className="mt-1 block min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-3 py-2 text-sm text-content-primary"
        >
          <option value="all">All categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-fee" className="block text-sm font-medium text-content-primary">
          Fee
        </label>
        <select
          id="filter-fee"
          value={activeFeeFilter}
          onChange={(e) => updateParams({ fee: e.target.value })}
          className="mt-1 block min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-3 py-2 text-sm text-content-primary"
        >
          <option value="all">All fees</option>
          <option value="free">Free (₹0)</option>
          <option value="paid">Paid services</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-sort" className="block text-sm font-medium text-content-primary">
          Sort by
        </label>
        <select
          id="filter-sort"
          value={activeSort}
          onChange={(e) => updateParams({ sort: e.target.value })}
          className="mt-1 block min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-3 py-2 text-sm text-content-primary"
        >
          <option value="popular">Most requested</option>
          <option value="title">Alphabetical (A–Z)</option>
          <option value="fee-asc">Fee: Low to high</option>
        </select>
      </div>

      <button
        type="button"
        onClick={clearFilters}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
      >
        Clear filters
      </button>
    </div>
  );

  return (
    <aside aria-label="Filter services">
      {/* Mobile filter drawer toggle below lg: */}
      <div className="lg:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-filters-panel"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary"
        >
          {mobileOpen ? 'Hide filters' : 'Filter & sort'}
        </button>
        {mobileOpen ? (
          <div
            id="mobile-filters-panel"
            className="mt-3 rounded-lg border border-border-default bg-bg-surface p-4"
          >
            {filterControls}
          </div>
        ) : null}
      </div>

      {/* Inline filters at lg:+ */}
      <div className="hidden rounded-lg border border-border-default bg-bg-surface p-5 lg:block">
        <h2 className="mb-4 text-lg font-semibold text-content-primary">Filter services</h2>
        {filterControls}
      </div>
    </aside>
  );
}

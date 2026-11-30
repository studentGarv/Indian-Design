'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  /** Optional URL builder for link-based pagination */
  getPageHref?: (page: number) => string;
  className?: string;
}

/**
 * Accessible pagination control.
 * Indicates current page with `aria-current="page"` and both color + border/underline
 * visual treatment (never color alone).
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  getPageHref,
  className,
}: PaginationProps): React.ReactElement | null {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  const renderControl = (
    page: number,
    label: string,
    ariaLabel: string,
    isCurrent: boolean,
    disabled: boolean,
    children: React.ReactNode
  ) => {
    const baseClasses = cn(
      'inline-flex min-h-target min-w-target items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
      isCurrent
        ? 'border-strong border-action-primary bg-action-primary text-content-on-primary font-bold underline underline-offset-4'
        : 'border border-border-default bg-bg-surface text-content-primary hover:bg-neutral-100',
      disabled && 'pointer-events-none opacity-50'
    );

    if (getPageHref && !disabled) {
      return (
        <a
          href={getPageHref(page)}
          aria-label={ariaLabel}
          aria-current={isCurrent ? 'page' : undefined}
          className={baseClasses}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => onPageChange?.(page)}
        aria-label={ariaLabel}
        aria-current={isCurrent ? 'page' : undefined}
        className={baseClasses}
      >
        {children}
      </button>
    );
  };

  return (
    <nav aria-label="Pagination" className={cn('flex items-center justify-center', className)}>
      <ul className="flex flex-wrap items-center gap-1.5">
        <li>
          {renderControl(
            currentPage - 1,
            'Previous',
            'Previous page',
            false,
            !hasPrev,
            <span className="inline-flex items-center gap-1">
              <ChevronLeft className="h-icon-sm w-icon-sm rtl:rotate-180" aria-hidden="true" />
              <span>Previous</span>
            </span>
          )}
        </li>

        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <li key={page}>
              {renderControl(page, String(page), `Page ${page}`, isCurrent, false, page)}
            </li>
          );
        })}

        <li>
          {renderControl(
            currentPage + 1,
            'Next',
            'Next page',
            false,
            !hasNext,
            <span className="inline-flex items-center gap-1">
              <span>Next</span>
              <ChevronRight className="h-icon-sm w-icon-sm rtl:rotate-180" aria-hidden="true" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** Maximum items visible on mobile viewports (default 2: first and last) */
  maxItemsMobile?: number;
  className?: string;
}

/**
 * Semantic breadcrumb navigation with mobile truncation and RTL-ready logical spacing.
 * The last item is rendered as plain text with `aria-current="page"`.
 */
export function Breadcrumbs({
  items,
  maxItemsMobile = 2,
  className,
}: BreadcrumbsProps): React.ReactElement | null {
  if (!items || items.length === 0) {
    return null;
  }

  const lastIndex = items.length - 1;
  const shouldTruncateMobile = items.length > maxItemsMobile;

  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm text-content-secondary', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === lastIndex;
          const isFirst = index === 0;
          const isHiddenOnMobile =
            shouldTruncateMobile && !isFirst && !isLast && index < lastIndex - (maxItemsMobile - 2);

          return (
            <React.Fragment key={`${item.label}-${index}`}>
              {shouldTruncateMobile && index === 1 && (
                <li
                  className="inline-flex items-center sm:hidden"
                  aria-hidden="true"
                >
                  <span className="px-1 text-content-secondary">…</span>
                  <ChevronRight className="ms-1 h-icon-sm w-icon-sm text-content-secondary rtl:rotate-180" />
                </li>
              )}

              <li
                className={cn(
                  'inline-flex items-center',
                  isHiddenOnMobile ? 'hidden sm:inline-flex' : 'inline-flex'
                )}
              >
                {isLast ? (
                  <span
                    aria-current="page"
                    className="font-medium text-content-primary"
                  >
                    {item.label}
                  </span>
                ) : item.href ? (
                  <a
                    href={item.href}
                    className="inline-flex min-h-target items-center text-link underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="text-content-secondary">{item.label}</span>
                )}

                {!isLast && (
                  <ChevronRight
                    className="ms-1.5 h-icon-sm w-icon-sm shrink-0 text-content-secondary rtl:rotate-180"
                    aria-hidden="true"
                  />
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

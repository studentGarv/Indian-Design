import React from 'react';
import Link from 'next/link';
import { Circle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { NavItem } from './types';

export interface MobileNavProps {
  /** 3–5 validated task destinations */
  items: NavItem[];
  /** Current active pathname */
  currentPath: string;
  /** Accessible landmark label */
  ariaLabel?: string;
  /** Additional className */
  className?: string;
}

function isRouteActive(href: string, currentPath: string): boolean {
  if (href === currentPath) return true;
  if (href !== '/' && href.length > 3 && currentPath.startsWith(`${href}/`)) {
    return true;
  }
  return false;
}

/**
 * MobileNav — Fixed bottom navigation bar for viewports below lg:.
 * Enforces 3–5 icon + text label items, 44x44px minimum touch targets,
 * safe-area-inset-bottom clearance, and non-color-only active indicators.
 */
export function MobileNav({
  items,
  currentPath,
  ariaLabel = 'Mobile navigation',
  className,
}: MobileNavProps) {
  // Enforce max 5 destinations
  const visibleItems = items.slice(0, 5);
  const activeIndex = visibleItems.findIndex((item) => isRouteActive(item.href, currentPath));

  return (
    <nav
      aria-label={ariaLabel}
      data-sticky-region="mobile-nav"
      className={cn(
        'fixed bottom-0 inset-x-0 z-sticky bg-bg-surface border-t border-border-default pb-[env(safe-area-inset-bottom)]',
        className
      )}
    >
      <ul className="flex items-stretch justify-around list-none m-0 p-0">
        {visibleItems.map((item, index) => {
          const isActive = index === activeIndex;
          const Icon = item.icon ?? Circle;

          return (
            <li key={item.href} className="flex-1 flex justify-center">
              <Link
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.ariaLabel}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 w-full min-h-target min-w-target px-2 py-2 text-xs transition-colors duration-fast',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
                  isActive
                    ? 'text-action-primary font-semibold underline underline-offset-4 border-t-strong border-action-primary'
                    : 'text-content-secondary font-medium hover:text-content-primary'
                )}
              >
                <Icon className="h-icon-md w-icon-md shrink-0" aria-hidden={true} />
                <span className="truncate max-w-full">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

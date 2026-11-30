'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { NavItem } from './types';

export interface DesktopNavProps {
  /** 3–5 validated primary task links */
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
 * DesktopNav — Primary horizontal navigation for lg: viewports and above.
 * Supports 3–5 validated task links, click-activated disclosure sub-menus,
 * Escape to close, Arrow-key navigation inside disclosures, and focus return.
 */
export function DesktopNav({
  items,
  currentPath,
  ariaLabel = 'Main navigation',
  className,
}: DesktopNavProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuRefs = useRef<Array<HTMLUListElement | null>>([]);
  const containerRef = useRef<HTMLElement | null>(null);

  // Enforce max 5 primary destinations
  const visibleItems = items.slice(0, 5);

  const closeMenu = useCallback((returnFocusToIndex?: number) => {
    setOpenIndex(null);
    if (typeof returnFocusToIndex === 'number') {
      triggerRefs.current[returnFocusToIndex]?.focus();
    }
  }, []);

  // Close on outside click
  useEffect(() => {
    if (openIndex === null) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenIndex(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [openIndex]);

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const isOpen = openIndex === index;
    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      closeMenu(index);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        setOpenIndex(index);
        requestAnimationFrame(() => {
          const firstLink = menuRefs.current[index]?.querySelector<HTMLElement>('a');
          firstLink?.focus();
        });
      } else {
        const firstLink = menuRefs.current[index]?.querySelector<HTMLElement>('a');
        firstLink?.focus();
      }
    }
  };

  const handleSubmenuKeyDown = (
    event: React.KeyboardEvent<HTMLAnchorElement>,
    index: number
  ) => {
    const links = Array.from(
      menuRefs.current[index]?.querySelectorAll<HTMLElement>('a') ?? []
    );
    if (links.length === 0) return;

    const currentIdx = links.indexOf(document.activeElement as HTMLElement);

    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(index);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = currentIdx < links.length - 1 ? currentIdx + 1 : 0;
      links[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = currentIdx > 0 ? currentIdx - 1 : links.length - 1;
      links[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      links[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  // Determine single active item index so aria-current="page" is never duplicated
  const activeIndex = visibleItems.findIndex((item) => isRouteActive(item.href, currentPath));

  return (
    <nav
      ref={containerRef}
      aria-label={ariaLabel}
      className={cn('items-center', className)}
    >
      <ul className="flex items-center gap-1 list-none m-0 p-0">
        {visibleItems.map((item, index) => {
          const isActive = index === activeIndex;
          const Icon = item.icon;
          const hasChildren = Boolean(item.children && item.children.length > 0);
          const isOpen = openIndex === index;

          if (hasChildren && item.children) {
            const submenuId = `desktop-nav-submenu-${index}`;
            return (
              <li key={item.href} className="relative">
                <button
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={submenuId}
                  aria-label={item.ariaLabel}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  onKeyDown={(e) => handleTriggerKeyDown(e, index)}
                  className={cn(
                    'inline-flex items-center gap-2 min-h-target px-3 py-2 rounded-md text-sm transition-colors duration-fast',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
                    isActive
                      ? 'text-action-primary font-semibold underline underline-offset-4 bg-primary-50'
                      : 'text-content-primary font-medium hover:bg-bg-surface-subtle'
                  )}
                >
                  {Icon && <Icon className="h-icon-sm w-icon-sm shrink-0" aria-hidden={true} />}
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      'h-icon-sm w-icon-sm shrink-0 transition-transform duration-fast',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden={true}
                  />
                </button>
                {isOpen && (
                  <ul
                    id={submenuId}
                    ref={(el) => {
                      menuRefs.current[index] = el;
                    }}
                    className="absolute start-0 top-full mt-1 min-w-56 z-dropdown rounded-md border border-border-default bg-bg-surface shadow-2 p-1 list-none"
                  >
                    {item.children.map((child) => {
                      const childActive = isRouteActive(child.href, currentPath);
                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={childActive ? 'page' : undefined}
                            onClick={() => setOpenIndex(null)}
                            onKeyDown={(e) => handleSubmenuKeyDown(e, index)}
                            className={cn(
                              'block min-h-target px-3 py-2 rounded-sm text-sm transition-colors duration-fast',
                              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
                              childActive
                                ? 'text-action-primary font-semibold bg-primary-50'
                                : 'text-content-primary hover:bg-bg-surface-subtle'
                            )}
                          >
                            <span className="block">{child.label}</span>
                            {child.description && (
                              <span className="block text-xs text-content-secondary">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          }

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.ariaLabel}
                className={cn(
                  'inline-flex items-center gap-2 min-h-target px-3 py-2 rounded-md text-sm transition-colors duration-fast',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
                  isActive
                    ? 'text-action-primary font-semibold underline underline-offset-4 bg-primary-50'
                    : 'text-content-primary font-medium hover:bg-bg-surface-subtle'
                )}
              >
                {Icon && <Icon className="h-icon-sm w-icon-sm shrink-0" aria-hidden={true} />}
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

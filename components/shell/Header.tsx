'use client';

import React, { useState, useRef, useEffect, useId } from 'react';
import Link from 'next/link';
import { ArrowLeft, HelpCircle, User, ChevronDown, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Container } from '@/components/content/layout';
import { DesktopNav } from './DesktopNav';
import { LanguageSelector } from './LanguageSelector';
import type { HeaderVariant, NavItem, LanguageOption, UserSummary } from './types';

export interface HeaderProps {
  /** Header layout variant */
  variant: HeaderVariant;
  /** Current route pathname */
  currentPath: string;
  /** Current active locale code */
  currentLocale?: string;
  /** Service identity / site name */
  siteName?: string;
  /** Home route href */
  homeHref?: string;
  /** Help route href */
  helpHref?: string;
  /** Help link label */
  helpLabel?: string;
  /** Back/cancel href for task-focused variant */
  backHref?: string;
  /** Back/cancel label for task-focused variant */
  backLabel?: string;
  /** Primary navigation items for DesktopNav (default & authenticated variants) */
  navItems?: NavItem[];
  /** Authenticated user summary (authenticated variant) */
  user?: UserSummary;
  /** Available locales for LanguageSelector */
  locales?: LanguageOption[];
  /** Locale change callback */
  onLocaleChange?: (locale: string) => void;
  /** Additional className */
  className?: string;
}

/**
 * Header — Sticky top application header supporting all 4 variants:
 * - default: service identity, DesktopNav, LanguageSelector, help link
 * - authenticated: default + account summary entry point
 * - task-focused: back/cancel navigation + LanguageSelector + help link (no DesktopNav)
 * - minimal-safe: service identity + LanguageSelector + help link (error/404 pages)
 */
export function Header({
  variant,
  currentPath,
  currentLocale = 'en',
  siteName = 'Indian Context Website',
  homeHref,
  helpHref,
  helpLabel = 'Help',
  backHref,
  backLabel = 'Back',
  navItems = [],
  user,
  locales,
  onLocaleChange,
  className,
}: HeaderProps) {
  const [accountOpen, setAccountOpen] = useState(false);
  const accountTriggerRef = useRef<HTMLButtonElement | null>(null);
  const accountContainerRef = useRef<HTMLDivElement | null>(null);
  const accountMenuId = useId();

  const resolvedHomeHref = homeHref ?? `/${currentLocale}`;
  const resolvedHelpHref = helpHref ?? `/${currentLocale}/help`;
  const resolvedBackHref = backHref ?? resolvedHomeHref;
  const resolvedAccountHref = user?.accountHref ?? `/${currentLocale}/account`;

  useEffect(() => {
    if (!accountOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (accountContainerRef.current && !accountContainerRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setAccountOpen(false);
        accountTriggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [accountOpen]);

  const showDesktopNav =
    (variant === 'default' || variant === 'authenticated') && navItems.length > 0;

  return (
    <header
      data-header-variant={variant}
      data-sticky-region="header"
      className={cn(
        'sticky top-0 z-sticky w-full bg-bg-surface border-b border-border-default',
        className
      )}
    >
      <Container size="xl" className="min-h-control-lg lg:min-h-16 flex items-center justify-between gap-3 py-2">
        {/* Start slot: Back/Cancel (task-focused) OR Service Identity */}
        <div className="flex items-center gap-4 min-w-0">
          {variant === 'task-focused' ? (
            <Link
              href={resolvedBackHref}
              className="inline-flex items-center gap-2 min-h-target px-2 py-2 rounded-md text-sm font-medium text-content-primary hover:bg-bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
            >
              <ArrowLeft className="h-icon-sm w-icon-sm shrink-0" aria-hidden={true} />
              <span>{backLabel}</span>
            </Link>
          ) : (
            <Link
              href={resolvedHomeHref}
              className="inline-flex items-center gap-2 min-h-target px-2 py-1 rounded-md text-base font-bold text-primary-900 hover:text-action-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 truncate"
            >
              <span>{siteName}</span>
            </Link>
          )}

          {showDesktopNav && (
            <DesktopNav
              items={navItems}
              currentPath={currentPath}
              className="hidden lg:flex"
            />
          )}
        </div>

        {/* End slot: LanguageSelector, Help link, and optional Account entry point */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSelector
            currentLocale={currentLocale}
            locales={locales}
            onLocaleChange={onLocaleChange}
          />

          <Link
            href={resolvedHelpHref}
            className="inline-flex items-center gap-1 min-h-target min-w-target px-3 py-2 rounded-md text-sm font-medium text-content-primary hover:bg-bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
          >
            <HelpCircle className="h-icon-sm w-icon-sm shrink-0" aria-hidden={true} />
            <span>{helpLabel}</span>
          </Link>

          {variant === 'authenticated' && (
            <div ref={accountContainerRef} className="relative">
              <button
                ref={accountTriggerRef}
                type="button"
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                aria-controls={accountMenuId}
                onClick={() => setAccountOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 min-h-target min-w-target px-3 py-2 rounded-md border border-border-default bg-bg-surface text-sm font-medium text-content-primary hover:bg-bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
              >
                <span className="inline-flex items-center justify-center h-avatar-sm w-avatar-sm rounded-full bg-primary-100 text-primary-900 font-semibold">
                  <User className="h-icon-sm w-icon-sm" aria-hidden={true} />
                </span>
                <span className="hidden sm:inline max-w-32 truncate">
                  {user?.name ?? 'Account'}
                </span>
                <ChevronDown
                  className={cn(
                    'h-icon-sm w-icon-sm shrink-0 transition-transform duration-fast',
                    accountOpen && 'rotate-180'
                  )}
                  aria-hidden={true}
                />
              </button>

              {accountOpen && (
                <div
                  id={accountMenuId}
                  role="menu"
                  className="absolute end-0 top-full mt-1 w-56 z-dropdown rounded-md border border-border-default bg-bg-surface shadow-2 p-1"
                >
                  {user?.email && (
                    <div className="px-3 py-2 border-b border-border-default">
                      <p className="text-sm font-semibold text-content-primary truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-content-secondary truncate">{user.email}</p>
                    </div>
                  )}
                  <Link
                    href={resolvedAccountHref}
                    role="menuitem"
                    onClick={() => setAccountOpen(false)}
                    className="flex items-center gap-2 min-h-target px-3 py-2 rounded-sm text-sm text-content-primary hover:bg-bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  >
                    <User className="h-icon-sm w-icon-sm shrink-0" aria-hidden={true} />
                    <span>Account settings</span>
                  </Link>
                  {user?.onSignOut && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountOpen(false);
                        user.onSignOut?.();
                      }}
                      className="w-full flex items-center gap-2 min-h-target px-3 py-2 rounded-sm text-sm text-error-fg hover:bg-error-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus text-start"
                    >
                      <LogOut className="h-icon-sm w-icon-sm shrink-0" aria-hidden={true} />
                      <span>Sign out</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </Container>
    </header>
  );
}

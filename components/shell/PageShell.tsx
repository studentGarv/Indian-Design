'use client';

import React, { useEffect } from 'react';
import { cn } from '@/lib/utils/cn';
import { SkipToContentLink } from '@/lib/accessibility';
import { getHeaderVariant, shouldShowMobileNav, type HeaderVariant } from '@/lib/utils/getHeaderVariant';
import { registerStickyRegion, unregisterStickyRegion } from '@/lib/layout/StickyRegion';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileNav } from './MobileNav';
import type { NavItem, FooterLinkGroup, LanguageOption, UserSummary } from './types';

/**
 * Validated task-destination route prefixes where MobileNav is permitted.
 * MobileNav renders ONLY when the current route matches this config map
 * and the header variant is not task-focused or minimal-safe.
 */
export const VALIDATED_MOBILE_NAV_PREFIXES: readonly string[] = [
  '/',
  '/tasks',
  '/search',
  '/help',
  '/account',
  '/dashboard',
];

/**
 * Checks whether a localized pathname belongs to the validated task-destination config map.
 */
export function isValidatedTaskDestination(pathname: string): boolean {
  const stripped = pathname.trim().replace(/^\/[a-z]{2}(?=\/|$)/i, '') || '/';
  return VALIDATED_MOBILE_NAV_PREFIXES.some((prefix) => {
    if (prefix === '/') {
      return stripped === '/';
    }
    return stripped === prefix || stripped.startsWith(`${prefix}/`);
  });
}

export interface PageShellProps {
  /** Page body content rendered inside <main id="main-content"> */
  children: React.ReactNode;
  /** Current route pathname used for variant & nav resolution */
  currentPath: string;
  /** Current active locale code */
  currentLocale?: string;
  /** Optional explicit Header variant override (defaults to getHeaderVariant(currentPath)) */
  headerVariant?: HeaderVariant;
  /** Primary task navigation items (3–5 destinations) */
  navItems?: NavItem[];
  /** Service / site identity name */
  siteName?: string;
  /** Authenticated user summary (used when variant is authenticated) */
  user?: UserSummary;
  /** Footer secondary link groups */
  footerLinks?: FooterLinkGroup[];
  /** Available locales for LanguageSelector */
  locales?: LanguageOption[];
  /** Optional locale change callback */
  onLocaleChange?: (locale: string) => void;
  /** Skip link label override */
  skipLinkLabel?: string;
  /** Additional className for <main> */
  mainClassName?: string;
}

/**
 * PageShell — Shared root page shell composing:
 * SkipToContentLink -> Header -> <main id="main-content"> -> Footer -> conditional MobileNav.
 * Enforces the P11 Sticky Budget via StickyRegion registry.
 */
export function PageShell({
  children,
  currentPath,
  currentLocale = 'en',
  headerVariant,
  navItems = [],
  siteName,
  user,
  footerLinks,
  locales,
  onLocaleChange,
  skipLinkLabel,
  mainClassName,
}: PageShellProps) {
  const resolvedVariant = headerVariant ?? getHeaderVariant(currentPath);

  const showMobileNav =
    resolvedVariant !== 'task-focused' &&
    resolvedVariant !== 'minimal-safe' &&
    shouldShowMobileNav(currentPath) &&
    isValidatedTaskDestination(currentPath) &&
    navItems.length >= 3;

  useEffect(() => {
    registerStickyRegion('header', 'top');
    if (showMobileNav) {
      registerStickyRegion('mobile-nav', 'bottom');
    } else {
      unregisterStickyRegion('mobile-nav');
    }
    return () => {
      unregisterStickyRegion('header');
      unregisterStickyRegion('mobile-nav');
    };
  }, [showMobileNav]);

  return (
    <div className="min-h-screen flex flex-col bg-bg-page text-content-primary">
      <SkipToContentLink label={skipLinkLabel} />

      <Header
        variant={resolvedVariant}
        currentPath={currentPath}
        currentLocale={currentLocale}
        siteName={siteName}
        navItems={navItems}
        user={user}
        locales={locales}
        onLocaleChange={onLocaleChange}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className={cn(
          'flex-1 focus:outline-none',
          showMobileNav && 'pb-20 lg:pb-0',
          mainClassName
        )}
      >
        {children}
      </main>

      <Footer
        currentLocale={currentLocale}
        links={footerLinks}
        locales={locales}
        onLocaleChange={onLocaleChange}
        operatorName={siteName}
      />

      {showMobileNav && (
        <MobileNav
          items={navItems}
          currentPath={currentPath}
          className="lg:hidden"
        />
      )}
    </div>
  );
}

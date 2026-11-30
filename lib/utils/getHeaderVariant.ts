/**
 * Determines the appropriate header variant based on the current route
 * @module lib/utils/getHeaderVariant
 */

export type HeaderVariant = 'default' | 'task-focused' | 'authenticated' | 'minimal-safe';

/**
 * Route patterns for each header variant
 */
const ROUTE_PATTERNS = {
  // Public routes use default header
  default: [
    /^\/[a-z]{2}\/?$/i, // Homepage: /en, /hi, etc.
    /^\/[a-z]{2}\/tasks/i, // Tasks listing
    /^\/[a-z]{2}\/search/i, // Search
    /^\/[a-z]{2}\/help/i, // Help center
    /^\/[a-z]{2}\/trust/i, // Trust/verification info
    /^\/[a-z]{2}\/content/i, // Content pages
    /^\/[a-z]{2}\/about/i, // About pages
  ],

  // Form flows, sign-in, and focused task completion
  taskFocused: [
    /^\/[a-z]{2}\/apply/i, // Application forms
    /^\/[a-z]{2}\/form/i, // Multi-step forms
    /^\/[a-z]{2}\/sign-in/i, // Sign in page
    /^\/[a-z]{2}\/sign-up/i, // Sign up page
    /^\/[a-z]{2}\/recover-access/i, // Password recovery
    /^\/[a-z]{2}\/reset-password/i, // Password reset
    /^\/[a-z]{2}\/verify/i, // Verification flows
    /^\/[a-z]{2}\/checkout/i, // Checkout flows
    /^\/[a-z]{2}\/payment/i, // Payment flows
  ],

  // Authenticated user areas
  authenticated: [
    /^\/[a-z]{2}\/account/i, // Account dashboard and settings
    /^\/[a-z]{2}\/profile/i, // User profile
    /^\/[a-z]{2}\/dashboard/i, // User dashboard
    /^\/[a-z]{2}\/history/i, // Activity history
    /^\/[a-z]{2}\/applications/i, // User's applications
    /^\/[a-z]{2}\/documents/i, // User's documents
  ],

  // Error and fallback pages
  minimalSafe: [
    /^\/[a-z]{2}\/error/i, // Error pages
    /^\/[a-z]{2}\/not-found/i, // 404 pages
    /^\/[a-z]{2}\/404/i, // 404 pages (alternate)
    /^\/[a-z]{2}\/500/i, // Server error pages
    /^\/[a-z]{2}\/maintenance/i, // Maintenance pages
    /^\/[a-z]{2}\/offline/i, // Offline pages
  ],
};

/**
 * Determines the appropriate header variant for a given pathname
 * @param pathname - The current route pathname (e.g., '/en/tasks', '/hi/account/settings')
 * @returns The header variant to use for this route
 */
export function getHeaderVariant(pathname: string): HeaderVariant {
  // Normalize pathname
  const normalizedPath = pathname.trim();

  // Check minimal-safe first (highest priority for error states)
  for (const pattern of ROUTE_PATTERNS.minimalSafe) {
    if (pattern.test(normalizedPath)) {
      return 'minimal-safe';
    }
  }

  // Check task-focused (forms and sign-in flows)
  for (const pattern of ROUTE_PATTERNS.taskFocused) {
    if (pattern.test(normalizedPath)) {
      return 'task-focused';
    }
  }

  // Check authenticated areas
  for (const pattern of ROUTE_PATTERNS.authenticated) {
    if (pattern.test(normalizedPath)) {
      return 'authenticated';
    }
  }

  // Check default public routes
  for (const pattern of ROUTE_PATTERNS.default) {
    if (pattern.test(normalizedPath)) {
      return 'default';
    }
  }

  // Unknown routes default to 'default' variant (safe fallback)
  return 'default';
}

/**
 * Check if a route should show the mobile navigation
 * Mobile nav is hidden on task-focused and minimal-safe variants
 * @param pathname - The current route pathname
 * @returns true if mobile nav should be shown
 */
export function shouldShowMobileNav(pathname: string): boolean {
  const variant = getHeaderVariant(pathname);
  return variant !== 'task-focused' && variant !== 'minimal-safe';
}

/**
 * Check if a route should show the language selector
 * Language selector is always shown except in minimal-safe variant
 * @param pathname - The current route pathname
 * @returns true if language selector should be shown
 */
export function shouldShowLanguageSelector(pathname: string): boolean {
  const _variant = getHeaderVariant(pathname);
  // Language selector shown in all variants except when specified otherwise
  // For now, show in all variants as per requirements
  return true;
}

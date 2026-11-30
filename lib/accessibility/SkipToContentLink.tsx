import React from 'react';

export interface SkipToContentLinkProps {
  /**
   * Target ID to navigate to (without the # prefix)
   * Default: "main-content"
   */
  targetId?: string;
  
  /**
   * Custom label for the skip link
   * Default: "Skip to main content"
   */
  label?: string;
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * SkipToContentLink
 * 
 * First focusable element on every page that allows keyboard users to skip
 * navigation and jump directly to main content. Visible only on keyboard focus.
 * 
 * Must be the first element in PageShell.
 * 
 * @example
 * ```tsx
 * <SkipToContentLink />
 * // Navigates to #main-content
 * 
 * <SkipToContentLink targetId="search-results" label="Skip to search results" />
 * // Navigates to #search-results
 * ```
 */
export function SkipToContentLink({
  targetId = 'main-content',
  label = 'Skip to main content',
  className = '',
}: SkipToContentLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className={`
        skip-to-content
        absolute left-0 top-0 z-[100]
        bg-action-primary text-content-on-primary
        px-4 py-2 rounded-md
        font-semibold
        focus:ring-2 focus:ring-focus focus:ring-offset-2
        -translate-y-full
        focus:translate-y-0
        transition-transform
        ${className}
      `.trim()}
    >
      {label}
    </a>
  );
}

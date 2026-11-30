import React from 'react';

export interface LiveRegionProps {
  /**
   * Content to be announced to screen readers
   */
  children?: React.ReactNode;
  
  /**
   * Politeness level for announcements:
   * - "polite": Non-urgent announcements (result counts, loading complete)
   * - "assertive": Urgent announcements (errors, connection loss)
   * 
   * Default: "polite"
   */
  politeness?: 'polite' | 'assertive';
  
  /**
   * Whether the entire region should be read when any part changes
   * Default: true
   */
  atomic?: boolean;
  
  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * LiveRegion
 * 
 * ARIA live region component for announcing dynamic content changes to screen readers.
 * Renders with `role="status"` (polite) or `role="alert"` (assertive) based on politeness prop.
 * 
 * @example Polite announcement
 * ```tsx
 * <LiveRegion politeness="polite">
 *   {results.length} results found
 * </LiveRegion>
 * ```
 * 
 * @example Assertive announcement
 * ```tsx
 * <LiveRegion politeness="assertive">
 *   Connection lost. Retrying...
 * </LiveRegion>
 * ```
 */
export function LiveRegion({
  children,
  politeness = 'polite',
  atomic = true,
  className = '',
}: LiveRegionProps) {
  // Map politeness to ARIA role
  const role = politeness === 'assertive' ? 'alert' : 'status';
  
  // Map politeness to aria-live attribute
  const ariaLive = politeness === 'assertive' ? 'assertive' : 'polite';

  return (
    <div
      role={role}
      aria-live={ariaLive}
      aria-atomic={atomic}
      className={className}
    >
      {children}
    </div>
  );
}

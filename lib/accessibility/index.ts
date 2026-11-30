/**
 * Accessibility Utilities
 * 
 * Reusable accessibility hooks and components for focus management,
 * screen reader announcements, and keyboard navigation.
 * 
 * These utilities are shared by Dialog, Sheet, mobile menu, and other
 * interactive components to ensure consistent WCAG 2.2 Level AA compliance.
 */

export { useFocusTrap } from './useFocusTrap';
export { useReturnFocus } from './useReturnFocus';
export { LiveRegion, type LiveRegionProps } from './LiveRegion';
export { SkipToContentLink, type SkipToContentLinkProps } from './SkipToContentLink';

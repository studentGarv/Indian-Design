import React from 'react';
import { DesktopNav } from './DesktopNav';
import { MobileNav } from './MobileNav';
import type { NavItem } from './types';

export interface ResponsiveNavProps {
  /** Single shared navigation config (3–5 destinations) */
  items: NavItem[];
  /** Current active pathname */
  currentPath: string;
  /** Which surface(s) to render from the shared config */
  surface?: 'both' | 'desktop' | 'mobile';
  /** Accessible landmark label */
  ariaLabel?: string;
}

/**
 * ResponsiveNav — Single orchestrating navigation component.
 * Renders DesktopNav at lg: and above, and MobileNav below lg:,
 * sharing one items array without duplicating configuration.
 */
export function ResponsiveNav({
  items,
  currentPath,
  surface = 'both',
  ariaLabel,
}: ResponsiveNavProps) {
  return (
    <>
      {(surface === 'both' || surface === 'desktop') && (
        <DesktopNav
          items={items}
          currentPath={currentPath}
          ariaLabel={ariaLabel}
          className="hidden lg:flex"
        />
      )}
      {(surface === 'both' || surface === 'mobile') && (
        <MobileNav
          items={items}
          currentPath={currentPath}
          ariaLabel={ariaLabel}
          className="lg:hidden"
        />
      )}
    </>
  );
}

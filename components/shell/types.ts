import type React from 'react';
import type { HeaderVariant } from '@/lib/utils/getHeaderVariant';

export type { HeaderVariant };

export interface NavChildItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  /** Task-based verb label */
  label: string;
  /** Target route href */
  href: string;
  /** Optional supplemental icon component */
  icon?: React.ComponentType<{
    className?: string;
    'aria-hidden'?: React.AriaAttributes['aria-hidden'];
  }>;
  /** Optional accessible label override */
  ariaLabel?: string;
  /** Optional disclosure sub-menu items */
  children?: NavChildItem[];
}

export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  group: string;
  items: FooterLinkItem[];
}

export interface UserSummary {
  name: string;
  email?: string;
  avatarUrl?: string;
  accountHref?: string;
  onSignOut?: () => void;
}

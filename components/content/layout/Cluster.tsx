import React from 'react';
import { cn } from '@/lib/utils/cn';
import type { SpaceToken } from './Stack';

const GAP_CLASSES: Record<SpaceToken, string> = {
  '0': 'gap-0',
  '1': 'gap-1',
  '2': 'gap-2',
  '3': 'gap-3',
  '4': 'gap-4',
  '5': 'gap-5',
  '6': 'gap-6',
  '8': 'gap-8',
  '10': 'gap-10',
  '12': 'gap-12',
  '16': 'gap-16',
  '20': 'gap-20',
};

const ALIGN_CLASSES = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
} as const;

const JUSTIFY_CLASSES = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
} as const;

export interface ClusterProps extends React.HTMLAttributes<HTMLElement> {
  /** Spacing between wrapped items using design tokens */
  gap?: SpaceToken;
  /** Cross-axis alignment */
  align?: keyof typeof ALIGN_CLASSES;
  /** Main-axis justification */
  justify?: keyof typeof JUSTIFY_CLASSES;
  /** Whether items wrap onto multiple lines */
  wrap?: boolean;
  /** Semantic HTML element to render */
  as?: 'div' | 'section' | 'nav' | 'ul' | 'ol';
}

/**
 * Cluster — Horizontal wrapping flex layout primitive using token-based spacing.
 */
export function Cluster({
  gap = '3',
  align = 'center',
  justify = 'start',
  wrap = true,
  as: Component = 'div',
  className,
  children,
  ...props
}: ClusterProps) {
  return (
    <Component
      className={cn(
        'flex',
        wrap ? 'flex-wrap' : 'flex-nowrap',
        GAP_CLASSES[gap],
        ALIGN_CLASSES[align],
        JUSTIFY_CLASSES[justify],
        className
      )}
      {...(props as React.HTMLAttributes<HTMLElement>)}
    >
      {children}
    </Component>
  );
}

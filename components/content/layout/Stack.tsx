import React from 'react';
import { cn } from '@/lib/utils/cn';

export type SpaceToken = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8' | '10' | '12' | '16' | '20';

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

export interface StackProps extends React.HTMLAttributes<HTMLElement> {
  /** Spacing between stacked children using design tokens */
  gap?: SpaceToken;
  /** Cross-axis alignment */
  align?: keyof typeof ALIGN_CLASSES;
  /** Main-axis justification */
  justify?: keyof typeof JUSTIFY_CLASSES;
  /** Semantic HTML element to render */
  as?: 'div' | 'section' | 'article' | 'aside' | 'nav' | 'ul' | 'ol';
}

/**
 * Stack — Vertical flex layout primitive using token-based spacing.
 */
export function Stack({
  gap = '4',
  align = 'stretch',
  justify = 'start',
  as: Component = 'div',
  className,
  children,
  ...props
}: StackProps) {
  return (
    <Component
      className={cn(
        'flex flex-col',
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

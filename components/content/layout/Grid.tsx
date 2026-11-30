import React from 'react';
import { cn } from '@/lib/utils/cn';
import type { SpaceToken } from './Stack';

export type GridCols = 1 | 2 | 3 | 4 | 6 | 8 | 12;

const COLS_BASE: Record<GridCols, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  6: 'grid-cols-6',
  8: 'grid-cols-8',
  12: 'grid-cols-12',
};

const COLS_SM: Record<GridCols, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
  6: 'sm:grid-cols-6',
  8: 'sm:grid-cols-8',
  12: 'sm:grid-cols-12',
};

const COLS_MD: Record<GridCols, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  6: 'md:grid-cols-6',
  8: 'md:grid-cols-8',
  12: 'md:grid-cols-12',
};

const COLS_LG: Record<GridCols, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  6: 'lg:grid-cols-6',
  8: 'lg:grid-cols-8',
  12: 'lg:grid-cols-12',
};

const COLS_XL: Record<GridCols, string> = {
  1: 'xl:grid-cols-1',
  2: 'xl:grid-cols-2',
  3: 'xl:grid-cols-3',
  4: 'xl:grid-cols-4',
  6: 'xl:grid-cols-6',
  8: 'xl:grid-cols-8',
  12: 'xl:grid-cols-12',
};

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

export interface GridProps extends React.HTMLAttributes<HTMLElement> {
  /** Base column count (xs: 320px+, default 4-column system) */
  cols?: GridCols;
  /** Column count at sm (480px+) */
  colsSm?: GridCols;
  /** Column count at md (768px+, 8-column system) */
  colsMd?: GridCols;
  /** Column count at lg (1024px+, 12-column system) */
  colsLg?: GridCols;
  /** Column count at xl (1280px+) */
  colsXl?: GridCols;
  /** Token-based gap between grid cells */
  gap?: SpaceToken;
  /** Semantic HTML element */
  as?: 'div' | 'section' | 'ul' | 'ol';
}

/**
 * Grid — Responsive CSS grid primitive aligned with the 4/8/12-column breakpoint grid.
 */
export function Grid({
  cols = 1,
  colsSm,
  colsMd,
  colsLg,
  colsXl,
  gap = '4',
  as: Component = 'div',
  className,
  children,
  ...props
}: GridProps) {
  return (
    <Component
      className={cn(
        'grid',
        COLS_BASE[cols],
        colsSm && COLS_SM[colsSm],
        colsMd && COLS_MD[colsMd],
        colsLg && COLS_LG[colsLg],
        colsXl && COLS_XL[colsXl],
        GAP_CLASSES[gap],
        className
      )}
      {...(props as React.HTMLAttributes<HTMLElement>)}
    >
      {children}
    </Component>
  );
}

export type ColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 'full';

const SPAN_BASE: Record<ColSpan, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  7: 'col-span-7',
  8: 'col-span-8',
  9: 'col-span-9',
  10: 'col-span-10',
  11: 'col-span-11',
  12: 'col-span-12',
  full: 'col-span-full',
};

const SPAN_MD: Record<ColSpan, string> = {
  1: 'md:col-span-1',
  2: 'md:col-span-2',
  3: 'md:col-span-3',
  4: 'md:col-span-4',
  5: 'md:col-span-5',
  6: 'md:col-span-6',
  7: 'md:col-span-7',
  8: 'md:col-span-8',
  9: 'md:col-span-9',
  10: 'md:col-span-10',
  11: 'md:col-span-11',
  12: 'md:col-span-12',
  full: 'md:col-span-full',
};

const SPAN_LG: Record<ColSpan, string> = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  5: 'lg:col-span-5',
  6: 'lg:col-span-6',
  7: 'lg:col-span-7',
  8: 'lg:col-span-8',
  9: 'lg:col-span-9',
  10: 'lg:col-span-10',
  11: 'lg:col-span-11',
  12: 'lg:col-span-12',
  full: 'lg:col-span-full',
};

export interface GridItemProps extends React.HTMLAttributes<HTMLDivElement> {
  colSpan?: ColSpan;
  colSpanMd?: ColSpan;
  colSpanLg?: ColSpan;
}

/**
 * GridItem — Grid child with responsive column span props.
 */
export function GridItem({
  colSpan,
  colSpanMd,
  colSpanLg,
  className,
  children,
  ...props
}: GridItemProps) {
  return (
    <div
      className={cn(
        colSpan && SPAN_BASE[colSpan],
        colSpanMd && SPAN_MD[colSpanMd],
        colSpanLg && SPAN_LG[colSpanLg],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

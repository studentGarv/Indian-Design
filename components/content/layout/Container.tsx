import React from 'react';
import { cn } from '@/lib/utils/cn';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'reading';

const SIZE_CLASSES: Record<ContainerSize, string> = {
  sm: 'max-w-full',
  md: 'max-w-container-md',
  lg: 'max-w-container-lg',
  xl: 'max-w-container-xl',
  reading: 'max-w-reading',
};

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  /** Token-mapped container max-width */
  size?: ContainerSize;
  /** Semantic HTML element */
  as?: 'div' | 'section' | 'article' | 'main';
  /** Whether to apply responsive logical horizontal padding */
  padded?: boolean;
}

/**
 * Container — Centered max-width wrapper with token-mapped sizes and logical horizontal padding.
 */
export function Container({
  size = 'xl',
  as: Component = 'div',
  padded = true,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'w-full mx-auto',
        SIZE_CLASSES[size],
        padded && 'ps-4 pe-4 sm:ps-5 sm:pe-5 md:ps-8 md:pe-8 lg:ps-12 lg:pe-12 xl:ps-16 xl:pe-16',
        className
      )}
      {...(props as React.HTMLAttributes<HTMLElement>)}
    >
      {children}
    </Component>
  );
}

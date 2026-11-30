'use client';

import * as React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '@/lib/utils/cn';

export const TooltipProvider = TooltipPrimitive.Provider;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';

export interface TooltipProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Root> {
  /**
   * Hover delay in milliseconds before the tooltip appears.
   */
  delayDuration?: number;
}

/**
 * Tooltip renders supplementary information only.
 *
 * IMPORTANT: Never use Tooltip as the sole source of an accessible label for
 * any interactive element. Triggers must always carry their own accessible name
 * (visible label or `aria-label`) independent of Tooltip content.
 */
export function Tooltip({ delayDuration = 300, ...props }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root {...props} />
    </TooltipPrimitive.Provider>
  );
}

export interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> {
  /**
   * Preferred side of the trigger to render against.
   */
  side?: TooltipSide;
}

export const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(({ className, side = 'top', sideOffset = 6, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      side={side}
      sideOffset={sideOffset}
      className={cn(
        'z-tooltip max-w-xs rounded-md bg-bg-inverse px-3 py-1.5',
        'text-xs font-medium text-content-on-primary shadow-2',
        'animate-in fade-in-0 zoom-in-95',
        className
      )}
      {...props}
    />
  </TooltipPrimitive.Portal>
));

TooltipContent.displayName = 'TooltipContent';

'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2',
    'rounded-md font-semibold text-sm',
    'transition-colors duration-standard ease-standard',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
    'active:opacity-90',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none',
  ].join(' '),
  {
    variants: {
      variant: {
        primary:
          'bg-action-primary text-content-on-primary hover:bg-action-primary-hover',
        secondary:
          'bg-bg-surface text-content-primary border border-action-secondary-border hover:bg-bg-surface-subtle',
        tertiary:
          'bg-transparent text-link hover:bg-bg-surface-subtle',
        destructive:
          'bg-error-fg text-content-on-primary hover:opacity-90',
        icon:
          'bg-bg-surface text-content-primary border border-border-default hover:bg-bg-surface-subtle p-0',
      },
      size: {
        sm: 'min-h-control-sm px-3 text-xs',
        md: 'min-h-control-md px-4 text-sm',
        lg: 'min-h-control-lg px-6 text-base',
      },
    },
    compoundVariants: [
      {
        variant: 'icon',
        size: 'sm',
        className: 'min-h-control-sm min-w-[2.25rem] px-0',
      },
      {
        variant: 'icon',
        size: 'md',
        className: 'min-h-control-md min-w-target px-0',
      },
      {
        variant: 'icon',
        size: 'lg',
        className: 'min-h-control-lg min-w-[3.25rem] px-0',
      },
    ],
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

type BaseButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label'
> &
  Omit<VariantProps<typeof buttonVariants>, 'variant'> & {
    asChild?: boolean;
    loading?: boolean;
    loadingText?: string;
    disabledReason?: string;
  };

export type ButtonProps =
  | (BaseButtonProps & {
      variant: 'icon';
      /**
       * Required for icon-only buttons to ensure an accessible name.
       */
      'aria-label': string;
    })
  | (BaseButtonProps & {
      variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive';
      'aria-label'?: string;
    });

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      asChild = false,
      loading = false,
      loadingText,
      disabled,
      disabledReason,
      children,
      type = 'button',
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const reasonId = React.useId();
    const isDisabled = Boolean(disabled || loading);

    const describedBy =
      [ariaDescribedBy, isDisabled && disabledReason ? reasonId : undefined]
        .filter(Boolean)
        .join(' ') || undefined;

    if (asChild) {
      return (
        <Slot
          ref={ref}
          className={cn(buttonVariants({ variant, size }), className)}
          aria-busy={loading || undefined}
          aria-disabled={isDisabled || undefined}
          aria-describedby={describedBy}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    const buttonEl = (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        aria-describedby={describedBy}
        {...props}
      >
        {loading && (
          <Loader2
            className="h-icon-sm w-icon-sm shrink-0 animate-spin"
            aria-hidden="true"
          />
        )}
        {children}
        {loading && loadingText && (
          <span className="sr-only" role="status" aria-live="polite">
            {loadingText}
          </span>
        )}
      </button>
    );

    if (disabledReason && isDisabled) {
      return (
        <span className="inline-flex flex-col items-start gap-1">
          {buttonEl}
          <span id={reasonId} className="text-xs text-content-secondary">
            {disabledReason}
          </span>
        </span>
      );
    }

    return buttonEl;
  }
);

Button.displayName = 'Button';

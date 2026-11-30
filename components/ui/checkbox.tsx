'use client';

import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check, Minus } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type CheckedState = CheckboxPrimitive.CheckedState;

export interface CheckboxProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    'checked' | 'defaultChecked'
  > {
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: string;
  /**
   * Controlled checked state. Consent checkboxes must never be pre-checked by default.
   */
  checked?: CheckedState;
  defaultChecked?: boolean;
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(
  (
    {
      className,
      label,
      description,
      error,
      checked,
      defaultChecked = false,
      indeterminate = false,
      disabled,
      id,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const checkboxId = id ?? generatedId;
    const labelId = `${checkboxId}-label`;
    const descriptionId = `${checkboxId}-description`;
    const errorId = `${checkboxId}-error`;

    const resolvedChecked: CheckedState | undefined = indeterminate
      ? 'indeterminate'
      : checked;

    const describedBy =
      [
        ariaDescribedBy,
        description ? descriptionId : undefined,
        error ? errorId : undefined,
      ]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className={cn('flex flex-col gap-1', className)}>
        <div className="flex items-start gap-3 min-h-target">
          <div className="flex min-h-target min-w-target items-center justify-center shrink-0">
            <CheckboxPrimitive.Root
              ref={ref}
              id={checkboxId}
              checked={resolvedChecked}
              defaultChecked={resolvedChecked === undefined ? defaultChecked : undefined}
              disabled={disabled}
              aria-labelledby={label && !props['aria-label'] ? labelId : props['aria-labelledby']}
              aria-invalid={Boolean(error) || ariaInvalid || undefined}
              aria-describedby={describedBy}
              className={cn(
                'peer h-5 w-5 shrink-0 rounded-sm border border-border-strong bg-bg-surface',
                'transition-colors duration-standard ease-standard',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
                'data-[state=checked]:border-action-primary data-[state=checked]:bg-action-primary data-[state=checked]:text-content-on-primary',
                'data-[state=indeterminate]:border-action-primary data-[state=indeterminate]:bg-action-primary data-[state=indeterminate]:text-content-on-primary',
                'aria-[invalid=true]:border-error-fg',
                'disabled:cursor-not-allowed disabled:opacity-50'
              )}
              {...props}
            >
              <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
                {resolvedChecked === 'indeterminate' ? (
                  <Minus className="h-icon-sm w-icon-sm" aria-hidden="true" />
                ) : (
                  <Check className="h-icon-sm w-icon-sm" aria-hidden="true" />
                )}
              </CheckboxPrimitive.Indicator>
            </CheckboxPrimitive.Root>
          </div>
          {(label || description) && (
            <div className="flex flex-col justify-center pt-2">
              {label && (
                <label
                  id={labelId}
                  htmlFor={checkboxId}
                  className={cn(
                    'text-sm font-medium text-content-primary cursor-pointer select-none',
                    disabled && 'cursor-not-allowed opacity-50'
                  )}
                >
                  {label}
                </label>
              )}
              {description && (
                <p
                  id={descriptionId}
                  className="text-xs text-content-secondary mt-1"
                >
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-medium text-error-fg"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

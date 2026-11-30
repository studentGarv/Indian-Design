'use client';

import * as React from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { cn } from '@/lib/utils/cn';

export interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> {
  legend?: React.ReactNode;
  error?: string;
}

export const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>(
  (
    {
      className,
      legend,
      error,
      children,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref
  ) => {
    const errorId = React.useId();
    const describedBy =
      [ariaDescribedBy, error ? errorId : undefined]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <fieldset className={cn('flex flex-col gap-2 border-0 p-0 m-0', className)}>
        {legend && (
          <legend className="text-sm font-semibold text-content-primary mb-1">
            {legend}
          </legend>
        )}
        <RadioGroupPrimitive.Root
          ref={ref}
          aria-invalid={Boolean(error) || ariaInvalid || undefined}
          aria-describedby={describedBy}
          className="flex flex-col gap-2"
          {...props}
        >
          {children}
        </RadioGroupPrimitive.Root>
        {error && (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-medium text-error-fg mt-1"
          >
            {error}
          </p>
        )}
      </fieldset>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';

export interface RadioGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> {
  label: React.ReactNode;
  description?: React.ReactNode;
}

export const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, label, description, id, disabled, ...props }, ref) => {
  const generatedId = React.useId();
  const itemId = id ?? generatedId;
  const labelId = `${itemId}-label`;
  const descriptionId = `${itemId}-description`;

  return (
    <div className={cn('flex items-start gap-3 min-h-target', className)}>
      <div className="flex min-h-target min-w-target items-center justify-center shrink-0">
        <RadioGroupPrimitive.Item
          ref={ref}
          id={itemId}
          disabled={disabled}
          aria-labelledby={props['aria-label'] ? undefined : labelId}
          aria-describedby={description ? descriptionId : undefined}
          className={cn(
            'aspect-square h-5 w-5 rounded-full border border-border-strong bg-bg-surface',
            'text-action-primary transition-colors duration-standard ease-standard',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
            'data-[state=checked]:border-action-primary',
            'disabled:cursor-not-allowed disabled:opacity-50'
          )}
          {...props}
        >
          <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
            <span className="h-2.5 w-2.5 rounded-full bg-action-primary" />
          </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
      </div>
      <div className="flex flex-col justify-center pt-2">
        <label
          id={labelId}
          htmlFor={itemId}
          className={cn(
            'text-sm font-medium text-content-primary cursor-pointer select-none',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        >
          {label}
        </label>
        {description && (
          <p id={descriptionId} className="text-xs text-content-secondary mt-1">
            {description}
          </p>
        )}
      </div>
    </div>
  );
});

RadioGroupItem.displayName = 'RadioGroupItem';

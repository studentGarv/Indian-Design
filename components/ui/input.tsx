'use client';

import * as React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type SupportedInputType =
  | 'text'
  | 'email'
  | 'password'
  | 'tel'
  | 'number'
  | 'date'
  | 'search';

const DEFAULT_INPUT_MODES: Record<
  SupportedInputType,
  React.HTMLAttributes<HTMLInputElement>['inputMode']
> = {
  text: 'text',
  email: 'email',
  password: 'text',
  tel: 'tel',
  number: 'numeric',
  date: 'none',
  search: 'search',
};

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'prefix'> {
  type?: SupportedInputType;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  /**
   * Accessible label for the password visibility toggle button.
   */
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      inputMode,
      autoComplete,
      prefix,
      suffix,
      disabled,
      showPasswordLabel = 'Show password',
      hidePasswordLabel = 'Hide password',
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);

    const isPassword = type === 'password';
    const resolvedType = isPassword && showPassword ? 'text' : type;
    const resolvedInputMode = inputMode ?? DEFAULT_INPUT_MODES[type];

    const hasAdornment = Boolean(prefix || suffix || isPassword);

    const inputClasses = cn(
      'w-full min-h-control-md rounded-md border border-border-strong',
      'bg-bg-surface text-content-primary text-base px-3 py-2',
      'placeholder:text-content-secondary',
      'transition-colors duration-standard ease-standard',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
      'aria-[invalid=true]:border-error-fg aria-[invalid=true]:ring-error-fg',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-bg-surface-subtle',
      prefix && 'pl-10',
      (suffix || isPassword) && 'pr-11',
      className
    );

    const inputElement = (
      <input
        ref={ref}
        type={resolvedType}
        inputMode={resolvedInputMode}
        autoComplete={autoComplete}
        disabled={disabled}
        className={inputClasses}
        {...props}
      />
    );

    if (!hasAdornment) {
      return inputElement;
    }

    return (
      <div className="relative flex w-full items-center">
        {prefix && (
          <span className="pointer-events-none absolute left-3 flex items-center text-content-secondary">
            {prefix}
          </span>
        )}
        {inputElement}
        {isPassword ? (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? hidePasswordLabel : showPasswordLabel}
            aria-pressed={showPassword}
            className={cn(
              'absolute right-1 flex min-h-target min-w-target items-center justify-center rounded-sm',
              'text-content-secondary hover:text-content-primary',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
              'disabled:cursor-not-allowed disabled:opacity-50'
            )}
          >
            {showPassword ? (
              <EyeOff className="h-icon-md w-icon-md" aria-hidden="true" />
            ) : (
              <Eye className="h-icon-md w-icon-md" aria-hidden="true" />
            )}
          </button>
        ) : (
          suffix && (
            <span className="pointer-events-none absolute right-3 flex items-center text-content-secondary">
              {suffix}
            </span>
          )
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

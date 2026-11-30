'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  helpText?: React.ReactNode;
  error?: string;
  showCharCount?: boolean;
  autoResize?: boolean;
  maxRows?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      helpText,
      error,
      showCharCount = false,
      autoResize = false,
      maxRows = 8,
      maxLength,
      value,
      defaultValue,
      onChange,
      id,
      rows = 3,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    const helpId = `${textareaId}-help`;
    const errorId = `${textareaId}-error`;
    const countId = `${textareaId}-count`;

    const internalRef = React.useRef<HTMLTextAreaElement | null>(null);
    const [charCount, setCharCount] = React.useState<number>(() => {
      if (typeof value === 'string') return value.length;
      if (typeof defaultValue === 'string') return defaultValue.length;
      return 0;
    });

    React.useEffect(() => {
      if (typeof value === 'string') {
        setCharCount(value.length);
      }
    }, [value]);

    const adjustHeight = React.useCallback(
      (el: HTMLTextAreaElement | null) => {
        if (!autoResize || !el) return;
        el.style.height = 'auto';
        const lineHeight =
          parseFloat(getComputedStyle(el).lineHeight || '24') || 24;
        const maxHeight = lineHeight * maxRows;
        el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
      },
      [autoResize, maxRows]
    );

    React.useEffect(() => {
      adjustHeight(internalRef.current);
    }, [charCount, adjustHeight]);

    const setRefs = (node: HTMLTextAreaElement | null) => {
      internalRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    };

    const describedBy =
      [
        ariaDescribedBy,
        helpText ? helpId : undefined,
        showCharCount ? countId : undefined,
        error ? errorId : undefined,
      ]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-content-primary"
          >
            {label}
          </label>
        )}
        <textarea
          ref={setRefs}
          id={textareaId}
          rows={rows}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          aria-invalid={Boolean(error) || ariaInvalid || undefined}
          aria-describedby={describedBy}
          onChange={(event) => {
            setCharCount(event.target.value.length);
            adjustHeight(event.target);
            onChange?.(event);
          }}
          className={cn(
            'w-full rounded-md border border-border-strong bg-bg-surface px-3 py-2',
            'text-base text-content-primary placeholder:text-content-secondary',
            'transition-colors duration-standard ease-standard',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
            'aria-[invalid=true]:border-error-fg aria-[invalid=true]:ring-error-fg',
            'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-bg-surface-subtle',
            autoResize && 'resize-none overflow-y-auto',
            className
          )}
          {...props}
        />
        {(helpText || showCharCount) && (
          <div className="flex items-center justify-between gap-2 text-xs text-content-secondary">
            <div>
              {helpText && <span id={helpId}>{helpText}</span>}
            </div>
            {showCharCount && (
              <span id={countId} aria-live="polite" className="tabular-nums">
                {maxLength !== undefined
                  ? `${charCount} / ${maxLength}`
                  : `${charCount} characters`}
              </span>
            )}
          </div>
        )}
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

Textarea.displayName = 'Textarea';

'use client';

import React, { useEffect, useRef } from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface ErrorSummaryItem {
  fieldId: string;
  label?: string;
  message: string;
}

export interface ErrorSummaryProps {
  errors: ErrorSummaryItem[];
  title?: string;
  /** Incrementing counter on each failed submit attempt triggers focus onto the summary */
  submitAttempt?: number;
  className?: string;
}

/**
 * ErrorSummary renders at the top of a form on failed submit attempts,
 * receives programmatic focus, announces via role="alert", and links directly
 * to each invalid field.
 */
export function ErrorSummary({
  errors,
  title = 'Please fix the following before continuing',
  submitAttempt = 0,
  className,
}: ErrorSummaryProps): React.ReactElement | null {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (errors.length > 0 && submitAttempt > 0) {
      containerRef.current?.focus();
    }
  }, [errors.length, submitAttempt]);

  if (errors.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      role="alert"
      tabIndex={-1}
      aria-labelledby="error-summary-title"
      className={cn(
        'rounded-lg border-strong border-error-fg bg-error-bg p-4 text-content-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-focus',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          className="mt-0.5 h-icon-md w-icon-md shrink-0 text-error-fg"
          aria-hidden="true"
        />
        <div className="space-y-2">
          <h2 id="error-summary-title" className="text-base font-semibold text-error-fg">
            {title}
          </h2>
          <ul className="list-disc space-y-1 ps-5 text-sm">
            {errors.map((err) => (
              <li key={err.fieldId}>
                <a
                  href={`#${err.fieldId}`}
                  className="font-medium text-error-fg underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {err.label ? `${err.label}: ${err.message}` : err.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

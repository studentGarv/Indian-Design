import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface StateAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: StateAction;
  secondaryAction?: StateAction;
  illustration?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/**
 * EmptyState for zero-result lists and uninitialized content sections.
 */
export function EmptyState({
  title,
  description,
  action,
  secondaryAction,
  illustration,
  children,
  className,
}: EmptyStateProps): React.ReactElement {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-lg border border-border-default bg-bg-surface p-6 text-center sm:p-10',
        className
      )}
    >
      {illustration && (
        <div className="mb-4 text-content-secondary" aria-hidden="true">
          {illustration}
        </div>
      )}

      <h2 className="text-lg font-semibold text-content-primary">{title}</h2>

      {description && (
        <p className="mt-2 max-w-reading text-sm text-content-secondary">
          {description}
        </p>
      )}

      {children && <div className="mt-4 w-full max-w-reading">{children}</div>}

      {(action || secondaryAction) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {action &&
            (action.href ? (
              <a
                href={action.href}
                className="inline-flex min-h-target items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {action.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={action.onClick}
                className="inline-flex min-h-target items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {action.label}
              </button>
            ))}

          {secondaryAction &&
            (secondaryAction.href ? (
              <a
                href={secondaryAction.href}
                className="inline-flex min-h-target items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {secondaryAction.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={secondaryAction.onClick}
                className="inline-flex min-h-target items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {secondaryAction.label}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}

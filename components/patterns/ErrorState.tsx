import React from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { StateAction } from './EmptyState';
import { HelpContactModule, type HelpContactModuleProps } from './HelpContactModule';

export interface ErrorStateProps {
  /** Specific, non-blaming title (never generic "Something went wrong") */
  title: string;
  /** Non-blaming explanation of what happened and how to recover */
  description: string;
  /** Required recovery action so the user is never stuck at a dead end */
  recoveryAction: StateAction;
  secondaryAction?: StateAction;
  referenceNumber?: string;
  helpContact?: HelpContactModuleProps;
  headingLevel?: 'h1' | 'h2' | 'h3';
  className?: string;
}

/**
 * ErrorState renders a specific, non-blaming, recoverable error experience.
 */
export function ErrorState({
  title,
  description,
  recoveryAction,
  secondaryAction,
  referenceNumber,
  helpContact,
  headingLevel = 'h2',
  className,
}: ErrorStateProps): React.ReactElement {
  const Heading = headingLevel;

  return (
    <div
      role="alert"
      className={cn(
        'rounded-lg border border-error-fg/30 bg-error-bg p-6 text-content-primary sm:p-8',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <AlertCircle
          className="mt-0.5 h-icon-lg w-icon-lg shrink-0 text-error-fg"
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <Heading className="text-lg font-semibold text-error-fg">{title}</Heading>
          <p className="mt-1.5 text-sm text-content-primary">{description}</p>

          {referenceNumber && (
            <p className="mt-2 text-xs text-content-secondary">
              Reference number:{' '}
              <span className="font-mono font-medium text-content-primary">
                {referenceNumber}
              </span>
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {recoveryAction.href ? (
              <a
                href={recoveryAction.href}
                className="inline-flex min-h-target items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {recoveryAction.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={recoveryAction.onClick}
                className="inline-flex min-h-target items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {recoveryAction.label}
              </button>
            )}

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
        </div>
      </div>

      {helpContact && (
        <div className="mt-6">
          <HelpContactModule {...helpContact} />
        </div>
      )}
    </div>
  );
}

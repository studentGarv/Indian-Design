'use client';

import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { LiveRegion } from '@/lib/accessibility';

export interface LoadingStateProps {
  variant?: 'skeleton' | 'spinner';
  label?: string;
  completedLabel?: string;
  isLoading?: boolean;
  /** Maximum time in ms before showing fallback instead of an infinite spinner (default 3000ms) */
  timeoutMs?: number;
  fallback?: React.ReactNode;
  skeletonLines?: number;
  className?: string;
}

/**
 * LoadingState announces start and completion via LiveRegion and enforces a
 * timeout fallback so infinite spinner states cannot occur.
 */
export function LoadingState({
  variant = 'skeleton',
  label = 'Loading content…',
  completedLabel = 'Content loaded',
  isLoading = true,
  timeoutMs = 3000,
  fallback,
  skeletonLines = 3,
  className,
}: LoadingStateProps): React.ReactElement {
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setTimedOut(false);
      return;
    }

    setTimedOut(false);
    const timer = setTimeout(() => {
      setTimedOut(true);
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [isLoading, timeoutMs]);

  if (!isLoading) {
    return <LiveRegion politeness="polite">{completedLabel}</LiveRegion>;
  }

  if (timedOut) {
    return (
      <div className={cn('w-full', className)}>
        <LiveRegion politeness="polite">Loading is taking longer than expected.</LiveRegion>
        {fallback ?? (
          <div
            role="status"
            className="rounded-lg border border-border-default bg-bg-surface-subtle p-4 text-sm text-content-primary"
          >
            <p className="font-medium">Still working on this</p>
            <p className="mt-1 text-content-secondary">
              This is taking longer than expected. You can wait a moment or refresh the page.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className={cn('w-full', className)}
    >
      <LiveRegion politeness="polite">{label}</LiveRegion>

      {variant === 'spinner' ? (
        <div className="flex items-center gap-3 py-4 text-sm text-content-secondary">
          <Loader2
            className="h-icon-md w-icon-md animate-spin text-action-primary"
            aria-hidden="true"
          />
          <span>{label}</span>
        </div>
      ) : (
        <div className="space-y-3 py-2" aria-hidden="true">
          {Array.from({ length: skeletonLines }).map((_, index) => (
            <div
              key={index}
              className={cn(
                'h-4 animate-pulse rounded-sm bg-neutral-200',
                index === skeletonLines - 1 ? 'w-2/3' : 'w-full'
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

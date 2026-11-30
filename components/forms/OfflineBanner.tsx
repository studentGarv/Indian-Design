'use client';

import React from 'react';
import { WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface OfflineBannerProps {
  isOffline: boolean;
  hasPendingRetry?: boolean;
  className?: string;
}

/**
 * Displays a non-intrusive status banner when the user loses internet connection,
 * reassuring them that form data is saved locally and submission will retry automatically.
 */
export function OfflineBanner({
  isOffline,
  hasPendingRetry = false,
  className,
}: OfflineBannerProps): React.ReactElement | null {
  if (!isOffline) {
    return null;
  }

  return (
    <div
      role="status"
      className={cn(
        'flex items-start gap-3 rounded-md border border-warning-fg/30 bg-warning-bg p-3 text-sm text-warning-fg',
        className
      )}
    >
      <WifiOff className="mt-0.5 h-icon-md w-icon-md shrink-0" aria-hidden="true" />
      <div className="text-content-primary">
        <p className="font-semibold text-warning-fg">You are currently offline</p>
        <p className="mt-0.5 text-xs text-content-secondary">
          {hasPendingRetry
            ? 'Your submission is queued and will be sent automatically when your connection returns.'
            : 'Your progress is being saved locally on this device so you will not lose any entered information.'}
        </p>
      </div>
    </div>
  );
}

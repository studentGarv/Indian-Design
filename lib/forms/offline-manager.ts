'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export interface OfflineDetectionState {
  isOffline: boolean;
  hasPendingRetry: boolean;
  queueRetry: (fn: () => Promise<void> | void) => void;
  clearRetryQueue: () => void;
}

/**
 * Tracks browser online/offline connectivity and supports queuing a form
 * submission to retry automatically when connection is restored.
 */
export function useOfflineDetection(): OfflineDetectionState {
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [hasPendingRetry, setHasPendingRetry] = useState(false);
  const retryFnRef = useRef<(() => Promise<void> | void) | null>(null);

  const queueRetry = useCallback((fn: () => Promise<void> | void) => {
    retryFnRef.current = fn;
    setHasPendingRetry(true);
  }, []);

  const clearRetryQueue = useCallback(() => {
    retryFnRef.current = null;
    setHasPendingRetry(false);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleOffline = () => {
      setIsOffline(true);
    };

    const handleOnline = async () => {
      setIsOffline(false);
      if (retryFnRef.current) {
        const fn = retryFnRef.current;
        retryFnRef.current = null;
        setHasPendingRetry(false);
        await fn();
      }
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  return {
    isOffline,
    hasPendingRetry,
    queueRetry,
    clearRetryQueue,
  };
}

import React from 'react';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface ContentAvailabilityProps {
  /** Requested language display name (e.g., "Tamil", "Hindi") */
  requestedLanguage: string;
  /** Fallback language display name currently shown (e.g., "English") */
  fallbackLanguage: string;
  /** Optional custom message override */
  message?: string;
  className?: string;
}

/**
 * Transparently discloses when content is not yet available in the user's
 * selected language and is falling back to another language.
 */
export function ContentAvailability({
  requestedLanguage,
  fallbackLanguage,
  message,
  className,
}: ContentAvailabilityProps): React.ReactElement | null {
  if (!requestedLanguage || requestedLanguage === fallbackLanguage) {
    return null;
  }

  return (
    <div
      role="status"
      className={cn(
        'flex items-start gap-2.5 rounded-md border border-info-fg/30 bg-info-bg px-4 py-3 text-sm text-info-fg',
        className
      )}
    >
      <Globe className="mt-0.5 h-icon-sm w-icon-sm shrink-0" aria-hidden="true" />
      <p className="text-content-primary">
        {message ??
          `This information is not yet available in ${requestedLanguage}. Showing ${fallbackLanguage}.`}
      </p>
    </div>
  );
}

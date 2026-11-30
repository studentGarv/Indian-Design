import React, { useId } from 'react';
import { cn } from '@/lib/utils/cn';

export interface ContentSectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  headingLevel?: 'h2' | 'h3' | 'h4';
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Structured content section with semantic `<section aria-labelledby={headingId}>`.
 */
export function ContentSection({
  eyebrow,
  title,
  description,
  headingLevel = 'h2',
  action,
  children,
  className,
}: ContentSectionProps): React.ReactElement {
  const headingId = useId();
  const Heading = headingLevel;

  return (
    <section
      aria-labelledby={headingId}
      className={cn('space-y-4 py-6', className)}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-reading space-y-1">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">
              {eyebrow}
            </p>
          )}
          <Heading
            id={headingId}
            className="text-xl font-bold text-content-primary sm:text-2xl"
          >
            {title}
          </Heading>
          {description && (
            <p className="text-base text-content-secondary">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      <div>{children}</div>
    </section>
  );
}

'use client';

import React from 'react';
import { z } from 'zod';
import { ExternalLink, CheckCircle2, Phone, Mail, Clock } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { formatDate } from '@/lib/utils/format';

/**
 * Contact channel with availability information for TrustIndicator.
 */
export interface TrustContactChannel {
  type: 'phone' | 'email';
  value: string;
  availability?: string;
}

/**
 * TrustIndicator data contract.
 * `verification.url` and `verification.lastReviewed` are required at compile time
 * and validated at runtime. Generic padlock icons, star ratings, and "Secured by"
 * badges are intentionally excluded from this schema.
 */
export interface TrustIndicatorData {
  operatorName: string;
  logo?: {
    src: string;
    alt: string;
  };
  affiliation?: string;
  verification: {
    url: string;
    lastReviewed: string | Date;
    authority?: string;
    licenseNumber?: string;
  };
  regulatoryInfo?: string;
  contactChannels?: TrustContactChannel[];
}

export const trustIndicatorSchema = z.object({
  operatorName: z.string().min(1),
  logo: z
    .object({
      src: z.string().min(1),
      alt: z.string().min(1),
    })
    .optional(),
  affiliation: z.string().optional(),
  verification: z.object({
    url: z.string().url().min(1),
    lastReviewed: z.union([z.string().min(1), z.date()]),
    authority: z.string().optional(),
    licenseNumber: z.string().optional(),
  }),
  regulatoryInfo: z.string().optional(),
  contactChannels: z
    .array(
      z.object({
        type: z.enum(['phone', 'email']),
        value: z.string().min(1),
        availability: z.string().optional(),
      })
    )
    .optional(),
});

export interface TrustIndicatorProps {
  data: TrustIndicatorData | null | undefined;
  compact?: boolean;
  locale?: string;
  className?: string;
}

/**
 * Displays verifiable operator identity, affiliation, and verification links.
 * Returns null (zero DOM output) if `verification.url` or `verification.lastReviewed`
 * is missing, null, undefined, or invalid.
 */
export function TrustIndicator({
  data,
  compact = false,
  locale = 'en',
  className,
}: TrustIndicatorProps): React.ReactElement | null {
  const parsed = trustIndicatorSchema.safeParse(data);
  if (!parsed.success) {
    return null;
  }

  const valid = parsed.data;
  let formattedDate: string;
  try {
    formattedDate = formatDate(valid.verification.lastReviewed, locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return null;
  }

  if (compact) {
    return (
      <div
        className={cn(
          'inline-flex flex-wrap items-center gap-2 rounded-md border border-border-default bg-bg-surface-subtle px-3 py-1.5 text-sm text-content-primary',
          className
        )}
      >
        <CheckCircle2 className="h-icon-sm w-icon-sm shrink-0 text-success-fg" aria-hidden="true" />
        <span className="font-medium">{valid.operatorName}</span>
        {valid.affiliation && (
          <span className="text-content-secondary">({valid.affiliation})</span>
        )}
        <a
          href={valid.verification.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-link underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-focus"
        >
          <span>Verify</span>
          <ExternalLink className="h-icon-sm w-icon-sm" aria-hidden="true" />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
        <span className="text-xs text-content-secondary">
          Last reviewed: {formattedDate}
        </span>
      </div>
    );
  }

  return (
    <aside
      aria-label={`Verification details for ${valid.operatorName}`}
      className={cn(
        'rounded-lg border border-border-default bg-bg-surface p-4 text-content-primary shadow-1 sm:p-5',
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          {valid.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={valid.logo.src}
              alt={valid.logo.alt}
              className="h-avatar-md w-avatar-md rounded-md object-contain"
            />
          )}
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2
                className="h-icon-md w-icon-md shrink-0 text-success-fg"
                aria-hidden="true"
              />
              <p className="text-md font-semibold text-content-primary">
                {valid.operatorName}
              </p>
            </div>
            {valid.affiliation && (
              <p className="mt-0.5 text-sm text-content-secondary">
                {valid.affiliation}
              </p>
            )}
          </div>
        </div>

        <a
          href={valid.verification.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-target items-center gap-1.5 rounded-md border border-border-default bg-bg-surface-subtle px-3 py-2 text-sm font-medium text-link hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-focus"
        >
          <span>
            {valid.verification.authority
              ? `Verified by ${valid.verification.authority}`
              : 'Verify official status'}
          </span>
          <ExternalLink className="h-icon-sm w-icon-sm shrink-0" aria-hidden="true" />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-border-default pt-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-content-secondary">Last reviewed</dt>
          <dd className="font-medium text-content-primary">{formattedDate}</dd>
        </div>

        {valid.verification.licenseNumber && (
          <div>
            <dt className="text-content-secondary">License number</dt>
            <dd className="font-mono font-medium text-content-primary">
              {valid.verification.licenseNumber}
            </dd>
          </div>
        )}

        {valid.regulatoryInfo && (
          <div className="sm:col-span-2">
            <dt className="text-content-secondary">Regulatory information</dt>
            <dd className="text-content-primary">{valid.regulatoryInfo}</dd>
          </div>
        )}
      </dl>

      {valid.contactChannels && valid.contactChannels.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-4 border-t border-border-default pt-3 text-sm">
          {valid.contactChannels.map((channel, index) => (
            <li key={`${channel.type}-${index}`} className="flex items-center gap-1.5">
              {channel.type === 'phone' ? (
                <Phone className="h-icon-sm w-icon-sm text-content-secondary" aria-hidden="true" />
              ) : (
                <Mail className="h-icon-sm w-icon-sm text-content-secondary" aria-hidden="true" />
              )}
              <a
                href={
                  channel.type === 'phone'
                    ? `tel:${channel.value}`
                    : `mailto:${channel.value}`
                }
                className="text-link underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {channel.value}
              </a>
              {channel.availability && (
                <span className="inline-flex items-center gap-1 text-xs text-content-secondary">
                  <Clock className="h-icon-sm w-icon-sm" aria-hidden="true" />
                  {channel.availability}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

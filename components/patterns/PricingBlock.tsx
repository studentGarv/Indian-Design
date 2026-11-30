'use client';

import React from 'react';
import { z } from 'zod';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { formatCurrency } from '@/lib/utils/format';

/**
 * Fee breakdown line item for PricingData.
 */
export interface PricingFeeItem {
  label: string;
  amount: number;
  description?: string;
}

/**
 * PricingBlock data contract.
 * `taxNote` and `termsUrl` are required at compile time and validated at runtime.
 */
export interface PricingData {
  amount: number;
  currency: string;
  taxNote: string;
  termsUrl: string;
  label?: string;
  eligibility?: string[];
  feeBreakdown?: PricingFeeItem[];
}

export const pricingDataSchema = z.object({
  amount: z.number().finite().nonnegative(),
  currency: z.string().trim().min(3),
  taxNote: z.string().trim().min(1),
  termsUrl: z.string().trim().min(1),
  label: z.string().optional(),
  eligibility: z.array(z.string().min(1)).optional(),
  feeBreakdown: z
    .array(
      z.object({
        label: z.string().min(1),
        amount: z.number().finite().nonnegative(),
        description: z.string().optional(),
      })
    )
    .optional(),
});

export interface PricingBlockProps {
  data: PricingData | null | undefined;
  locale?: string;
  className?: string;
}

/**
 * Displays transparent, locale-formatted pricing with mandatory tax note and terms link.
 * Returns null (zero DOM output) when `taxNote` or `termsUrl` is absent, empty, null, or undefined.
 */
export function PricingBlock({
  data,
  locale = 'en-IN',
  className,
}: PricingBlockProps): React.ReactElement | null {
  const parsed = pricingDataSchema.safeParse(data);
  if (!parsed.success) {
    return null;
  }

  const valid = parsed.data;

  let formattedTotal: string;
  try {
    formattedTotal = formatCurrency(valid.amount, valid.currency, locale);
  } catch {
    return null;
  }

  return (
    <section
      aria-label={valid.label ? `Pricing: ${valid.label}` : 'Pricing details'}
      className={cn(
        'rounded-lg border border-border-default bg-bg-surface p-4 text-content-primary shadow-1 sm:p-5',
        className
      )}
    >
      {valid.label && (
        <p className="text-sm font-medium text-content-secondary">{valid.label}</p>
      )}

      <div className="mt-1 flex flex-wrap items-baseline gap-2">
        <span className="text-2xl font-bold text-content-primary">
          {formattedTotal}
        </span>
        <span className="text-xs font-medium uppercase text-content-secondary">
          {valid.currency.toUpperCase()}
        </span>
      </div>

      <p className="mt-1 text-sm text-content-secondary">{valid.taxNote}</p>

      {valid.feeBreakdown && valid.feeBreakdown.length > 0 && (
        <dl className="mt-4 space-y-2 border-t border-border-default pt-3 text-sm">
          {valid.feeBreakdown.map((item, idx) => {
            const formattedItem = formatCurrency(item.amount, valid.currency, locale);
            return (
              <div key={`${item.label}-${idx}`} className="flex items-start justify-between gap-4">
                <dt className="font-medium text-content-primary">
                  {item.label}
                  {item.description && (
                    <span className="block text-xs font-normal text-content-secondary">
                      {item.description}
                    </span>
                  )}
                </dt>
                <dd className="font-medium text-content-primary">{formattedItem}</dd>
              </div>
            );
          })}
        </dl>
      )}

      {valid.eligibility && valid.eligibility.length > 0 && (
        <div className="mt-4 border-t border-border-default pt-3">
          <p className="text-sm font-medium text-content-primary">Eligibility</p>
          <ul className="mt-1.5 list-disc space-y-1 ps-5 text-sm text-content-secondary">
            {valid.eligibility.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 border-t border-border-default pt-3">
        <a
          href={valid.termsUrl}
          className="inline-flex min-h-target items-center gap-1.5 text-sm font-medium text-link underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-focus"
        >
          <span>View full fees, terms, and conditions</span>
          <ExternalLink className="h-icon-sm w-icon-sm shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

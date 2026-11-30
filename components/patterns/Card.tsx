import React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { StatusBadge, type StatusBadgeVariant } from './StatusBadge';
import { PricingBlock, type PricingData } from './PricingBlock';

export type CardHeadingLevel = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface BaseCardProps {
  title: string;
  description?: string;
  headingLevel?: CardHeadingLevel;
  className?: string;
}

export interface ContentCardProps extends BaseCardProps {
  variant: 'content';
  eyebrow?: string;
  href?: string;
  meta?: string;
}

export interface TaskCardProps extends BaseCardProps {
  variant: 'task';
  actionLabel: string;
  href?: string;
  onAction?: () => void;
  outcomeText?: string;
  secondaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}

export interface RecordCardProps extends BaseCardProps {
  variant: 'record';
  status: StatusBadgeVariant;
  statusLabel: string;
  referenceId?: string;
  dateText?: string;
  href?: string;
}

export interface StatusCardProps extends BaseCardProps {
  variant: 'status';
  status: StatusBadgeVariant;
  statusLabel: string;
  updatedAt?: string;
}

export interface PricingCardProps extends BaseCardProps {
  variant: 'pricing';
  pricing: PricingData;
  locale?: string;
}

export type CardProps =
  | ContentCardProps
  | TaskCardProps
  | RecordCardProps
  | StatusCardProps
  | PricingCardProps;

/**
 * Unified Card component supporting 5 domain variants:
 * content, task, record, status, and pricing.
 * Uses min-height instead of fixed height to accommodate variable script lengths.
 */
export function Card(props: CardProps): React.ReactElement {
  const { title, description, headingLevel = 'h3', className } = props;
  const Heading = headingLevel;

  const baseClasses = cn(
    'relative flex min-h-[140px] flex-col justify-between rounded-lg border border-border-default bg-bg-surface p-4 text-content-primary shadow-1 transition-shadow hover:shadow-2 sm:p-5',
    className
  );

  if (props.variant === 'pricing') {
    return (
      <article className={baseClasses}>
        <div className="mb-3">
          <Heading className="text-lg font-semibold text-content-primary">{title}</Heading>
          {description && (
            <p className="mt-1 text-sm text-content-secondary">{description}</p>
          )}
        </div>
        <PricingBlock data={props.pricing} locale={props.locale} className="border-0 p-0 shadow-0" />
      </article>
    );
  }

  if (props.variant === 'status') {
    return (
      <article className={baseClasses}>
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusBadge variant={props.status} label={props.statusLabel} />
            {props.updatedAt && (
              <span className="text-xs text-content-secondary">{props.updatedAt}</span>
            )}
          </div>
          <Heading className="text-lg font-semibold text-content-primary">{title}</Heading>
          {description && (
            <p className="text-sm text-content-secondary">{description}</p>
          )}
        </div>
      </article>
    );
  }

  if (props.variant === 'record') {
    const isSingleLink = Boolean(props.href);
    return (
      <article className={baseClasses}>
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusBadge variant={props.status} label={props.statusLabel} />
            {props.dateText && (
              <span className="text-xs text-content-secondary">{props.dateText}</span>
            )}
          </div>
          <Heading className="text-lg font-semibold text-content-primary">
            {isSingleLink ? (
              <a
                href={props.href}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </Heading>
          {description && (
            <p className="text-sm text-content-secondary">{description}</p>
          )}
        </div>
        {props.referenceId && (
          <p className="mt-3 font-mono text-xs text-content-secondary">
            Ref: {props.referenceId}
          </p>
        )}
      </article>
    );
  }

  if (props.variant === 'task') {
    const isMultiAction = Boolean(props.secondaryAction);
    const isSingleStretched = !isMultiAction && Boolean(props.href);

    return (
      <article className={baseClasses}>
        <div className="space-y-2">
          <Heading className="text-lg font-semibold text-content-primary">
            {isSingleStretched ? (
              <a
                href={props.href}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </Heading>
          {description && (
            <p className="text-sm text-content-secondary">{description}</p>
          )}
          {props.outcomeText && (
            <p className="text-xs font-medium text-primary-700">{props.outcomeText}</p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {isSingleStretched ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-link">
              <span>{props.actionLabel}</span>
              <ArrowRight className="h-icon-sm w-icon-sm rtl:rotate-180" aria-hidden="true" />
            </span>
          ) : props.href ? (
            <a
              href={props.href}
              className="inline-flex min-h-target items-center gap-1.5 rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <span>{props.actionLabel}</span>
              <ArrowRight className="h-icon-sm w-icon-sm rtl:rotate-180" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={props.onAction}
              className="inline-flex min-h-target items-center gap-1.5 rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <span>{props.actionLabel}</span>
              <ArrowRight className="h-icon-sm w-icon-sm rtl:rotate-180" aria-hidden="true" />
            </button>
          )}

          {props.secondaryAction &&
            (props.secondaryAction.href ? (
              <a
                href={props.secondaryAction.href}
                className="inline-flex min-h-target items-center rounded-md border border-action-secondary-border bg-bg-surface px-3 py-2 text-sm font-medium text-content-primary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {props.secondaryAction.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={props.secondaryAction.onClick}
                className="inline-flex min-h-target items-center rounded-md border border-action-secondary-border bg-bg-surface px-3 py-2 text-sm font-medium text-content-primary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {props.secondaryAction.label}
              </button>
            ))}
        </div>
      </article>
    );
  }

  // 'content' variant
  return (
    <article className={baseClasses}>
      <div className="space-y-1.5">
        {props.eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">
            {props.eyebrow}
          </p>
        )}
        <Heading className="text-lg font-semibold text-content-primary">
          {props.href ? (
            <a
              href={props.href}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </Heading>
        {description && (
          <p className="text-sm text-content-secondary">{description}</p>
        )}
      </div>
      {props.meta && (
        <p className="mt-3 text-xs text-content-secondary">{props.meta}</p>
      )}
    </article>
  );
}

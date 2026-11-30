'use client';

import React, { useId, useState } from 'react';
import { BookOpen, MessageSquare, Phone, Mail, Clock, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface HelpArticlesChannel {
  href: string;
  label?: string;
  available?: boolean;
}

export interface ChatChannel {
  onStartChat?: () => void;
  href?: string;
  available?: boolean;
  waitTime?: string;
  hours?: string;
  /** Human escalation path is mandatory whenever chat is enabled */
  humanEscalation: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}

export interface PhoneChannel {
  number: string;
  hours: string;
  available?: boolean;
  waitTime?: string;
}

export interface EmailChannel {
  address: string;
  responseTime: string;
  available?: boolean;
}

export interface HelpContactModuleProps {
  title?: string;
  description?: string;
  helpArticles?: HelpArticlesChannel;
  chat?: ChatChannel;
  phone?: PhoneChannel;
  email?: EmailChannel;
  /** When true, displays a consent disclosure before passing task context to support */
  contextConsent?: boolean;
  contextSummary?: string;
  onConsentChange?: (consented: boolean) => void;
  className?: string;
}

/**
 * Layered help and support contact module.
 * Channels are rendered in order: self-service help articles -> chat (with mandatory
 * human escalation) -> phone -> email. Unreachable channels are hidden or clearly
 * marked unavailable rather than rendered as dead links.
 */
export function HelpContactModule({
  title = 'Need help?',
  description = 'Choose a support option below.',
  helpArticles,
  chat,
  phone,
  email,
  contextConsent = false,
  contextSummary,
  onConsentChange,
  className,
}: HelpContactModuleProps): React.ReactElement {
  const [hasConsented, setHasConsented] = useState(false);
  const consentCheckboxId = useId();

  const handleConsentToggle = (checked: boolean) => {
    setHasConsented(checked);
    onConsentChange?.(checked);
  };

  return (
    <section
      aria-label={title}
      className={cn(
        'rounded-lg border border-border-default bg-bg-surface p-4 text-content-primary shadow-1 sm:p-6',
        className
      )}
    >
      <h2 className="text-lg font-semibold text-content-primary">{title}</h2>
      {description && (
        <p className="mt-1 text-sm text-content-secondary">{description}</p>
      )}

      {contextConsent && (
        <div className="mt-4 rounded-md border border-border-default bg-bg-surface-subtle p-3 text-sm">
          <div className="flex items-start gap-2.5">
            <input
              id={consentCheckboxId}
              type="checkbox"
              checked={hasConsented}
              onChange={(e) => handleConsentToggle(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded-sm border-border-strong text-action-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            />
            <label htmlFor={consentCheckboxId} className="cursor-pointer">
              <span className="font-medium text-content-primary">
                Share current task details with support
              </span>
              <span className="mt-0.5 block text-xs text-content-secondary">
                {contextSummary
                  ? `With your permission, we will include: ${contextSummary}`
                  : 'With your permission, your current page and reference details will be shared with the support team to help resolve your issue faster.'}
              </span>
            </label>
          </div>
        </div>
      )}

      <ol className="mt-4 space-y-3">
        {/* 1. Self-service help articles */}
        {helpArticles && (
          <li className="rounded-md border border-border-default bg-bg-surface-subtle p-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <BookOpen
                  className="mt-0.5 h-icon-md w-icon-md shrink-0 text-primary-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-content-primary">
                    {helpArticles.label ?? 'Self-service help articles'}
                  </p>
                  <p className="text-xs text-content-secondary">
                    Find step-by-step guides and answers available 24/7.
                  </p>
                </div>
              </div>
              {helpArticles.available !== false && helpArticles.href ? (
                <a
                  href={helpArticles.href}
                  className="inline-flex min-h-target items-center rounded-md border border-action-secondary-border bg-bg-surface px-3 py-2 text-sm font-medium text-link hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  Browse help articles
                </a>
              ) : (
                <span className="text-xs font-medium text-content-secondary">
                  Currently unavailable
                </span>
              )}
            </div>
          </li>
        )}

        {/* 2. Chat with mandatory visible human escalation */}
        {chat && (
          <li className="rounded-md border border-border-default bg-bg-surface-subtle p-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <MessageSquare
                  className="mt-0.5 h-icon-md w-icon-md shrink-0 text-primary-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-content-primary">
                    Live chat support
                  </p>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-content-secondary">
                    {chat.hours && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-icon-sm w-icon-sm" aria-hidden="true" />
                        {chat.hours}
                      </span>
                    )}
                    {chat.waitTime && <span>Estimated wait: {chat.waitTime}</span>}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {chat.available !== false && (chat.onStartChat || chat.href) ? (
                  chat.href ? (
                    <a
                      href={chat.href}
                      className="inline-flex min-h-target items-center rounded-md bg-action-primary px-3 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                      Start chat
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={chat.onStartChat}
                      className="inline-flex min-h-target items-center rounded-md bg-action-primary px-3 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                      Start chat
                    </button>
                  )
                ) : (
                  <span className="text-xs font-medium text-content-secondary">
                    Chat currently unavailable
                  </span>
                )}
              </div>
            </div>

            {/* Mandatory human escalation path */}
            <div className="mt-3 flex items-center gap-2 border-t border-border-default pt-2.5 text-xs">
              <UserCheck
                className="h-icon-sm w-icon-sm shrink-0 text-content-secondary"
                aria-hidden="true"
              />
              <span className="text-content-secondary">Prefer a person?</span>
              {chat.humanEscalation.href ? (
                <a
                  href={chat.humanEscalation.href}
                  className="font-medium text-link underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {chat.humanEscalation.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={chat.humanEscalation.onClick}
                  className="font-medium text-link underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {chat.humanEscalation.label}
                </button>
              )}
            </div>
          </li>
        )}

        {/* 3. Phone */}
        {phone && (
          <li className="rounded-md border border-border-default bg-bg-surface-subtle p-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-icon-md w-icon-md shrink-0 text-primary-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-content-primary">
                    Phone support
                  </p>
                  <p className="mt-0.5 text-xs text-content-secondary">
                    Hours: {phone.hours}
                    {phone.waitTime ? ` · Estimated wait: ${phone.waitTime}` : ''}
                  </p>
                </div>
              </div>
              {phone.available !== false && phone.number ? (
                <a
                  href={`tel:${phone.number.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-target items-center rounded-md border border-action-secondary-border bg-bg-surface px-3 py-2 text-sm font-medium text-link hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {phone.number}
                </a>
              ) : (
                <span className="text-xs font-medium text-content-secondary">
                  Currently unavailable
                </span>
              )}
            </div>
          </li>
        )}

        {/* 4. Email */}
        {email && (
          <li className="rounded-md border border-border-default bg-bg-surface-subtle p-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-icon-md w-icon-md shrink-0 text-primary-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-content-primary">
                    Email support
                  </p>
                  <p className="mt-0.5 text-xs text-content-secondary">
                    Expected response: {email.responseTime}
                  </p>
                </div>
              </div>
              {email.available !== false && email.address ? (
                <a
                  href={`mailto:${email.address}`}
                  className="inline-flex min-h-target items-center rounded-md border border-action-secondary-border bg-bg-surface px-3 py-2 text-sm font-medium text-link hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  {email.address}
                </a>
              ) : (
                <span className="text-xs font-medium text-content-secondary">
                  Currently unavailable
                </span>
              )}
            </div>
          </li>
        )}
      </ol>
    </section>
  );
}

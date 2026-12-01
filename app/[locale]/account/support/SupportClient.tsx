'use client';

import { useState } from 'react';
import type { SupportCase } from '@/lib/support/store';

export function SupportClient({ initialCases }: { initialCases: SupportCase[] }) {
  const [cases, setCases] = useState<SupportCase[]>(initialCases);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [channel, setChannel] = useState<'chat' | 'email' | 'phone'>('chat');
  const [consentContext, setConsentContext] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/support-cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          description,
          channel,
          consentToShareContext: consentContext,
          ...(consentContext
            ? {
                context: {
                  page: window.location.pathname,
                  userAgent: navigator.userAgent,
                },
              }
            : {}),
        }),
      });

      if (!res.ok) {
        setErrorMsg('Could not create support case. Please check your inputs.');
        return;
      }

      const data = (await res.json()) as { case: SupportCase };
      setCases((prev) => [data.case, ...prev]);
      setSubject('');
      setDescription('');
      setConsentContext(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <section
        aria-labelledby="new-case-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="new-case-heading" className="text-lg font-semibold text-content-primary">
          Open a new support case
        </h2>
        <form onSubmit={handleCreate} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="case-subject"
              className="block text-sm font-medium text-content-primary"
            >
              Subject
            </label>
            <input
              id="case-subject"
              type="text"
              required
              minLength={3}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1 min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-3 py-2 text-sm text-content-primary"
            />
          </div>

          <div>
            <label
              htmlFor="case-channel"
              className="block text-sm font-medium text-content-primary"
            >
              Preferred channel
            </label>
            <select
              id="case-channel"
              value={channel}
              onChange={(e) => setChannel(e.target.value as 'chat' | 'email' | 'phone')}
              className="mt-1 min-h-11 w-full max-w-xs rounded-md border border-border-default bg-bg-surface px-3 py-2 text-sm text-content-primary"
            >
              <option value="chat">Online chat</option>
              <option value="email">Email</option>
              <option value="phone">Phone callback</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="case-description"
              className="block text-sm font-medium text-content-primary"
            >
              Describe your issue
            </label>
            <textarea
              id="case-description"
              required
              minLength={10}
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 w-full rounded-md border border-border-default bg-bg-surface p-3 text-sm text-content-primary"
            />
          </div>

          <label className="flex items-start gap-3 text-sm text-content-secondary">
            <input
              type="checkbox"
              checked={consentContext}
              onChange={(e) => setConsentContext(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-border-default"
            />
            <span>
              Share current page path and browser info to help support diagnose faster (optional,
              shown before sending)
            </span>
          </label>

          {errorMsg ? (
            <p role="alert" className="text-sm text-error-fg">
              {errorMsg}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-5 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover disabled:opacity-50"
          >
            {submitting ? 'Submitting…' : 'Submit support case'}
          </button>
        </form>
      </section>

      <section aria-labelledby="case-list-heading" className="space-y-4">
        <h2 id="case-list-heading" className="text-lg font-semibold text-content-primary">
          Your support cases ({cases.length})
        </h2>
        {cases.map((item) => (
          <article
            key={item.id}
            className="rounded-lg border border-border-default bg-bg-surface p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-sm font-semibold text-content-primary">
                {item.referenceNumber}
              </p>
              <span className="rounded bg-bg-surface-subtle px-2.5 py-0.5 text-xs font-medium uppercase text-content-primary">
                {item.status} · {item.channel}
              </span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-content-primary">{item.subject}</h3>
            <p className="mt-1 text-sm text-content-secondary">{item.description}</p>
            <div className="mt-4 space-y-2 border-t border-border-default pt-3">
              <p className="text-xs font-semibold uppercase text-content-secondary">
                Case history &amp; next steps
              </p>
              {item.messages.map((msg) => (
                <div
                  key={msg.id}
                  className="rounded bg-bg-surface-subtle p-2.5 text-xs text-content-primary"
                >
                  <span className="font-semibold uppercase">{msg.sender}: </span>
                  <span>{msg.content}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

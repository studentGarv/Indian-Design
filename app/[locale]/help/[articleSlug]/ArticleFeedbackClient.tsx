'use client';

import { useState } from 'react';

export function ArticleFeedbackClient() {
  const [helpful, setHelpful] = useState<'yes' | 'no' | null>(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-default pt-6">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
        >
          Print or save as PDF
        </button>
      </div>

      <section
        aria-labelledby="feedback-heading"
        className="rounded-lg border border-border-default bg-bg-surface-subtle p-5"
      >
        <h2 id="feedback-heading" className="text-lg font-semibold text-content-primary">
          Was this helpful?
        </h2>

        {submitted ? (
          <p role="status" className="mt-2 text-sm font-medium text-success-fg">
            Thank you for your feedback.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-3 space-y-4"
          >
            <div className="flex gap-3">
              <button
                type="button"
                aria-pressed={helpful === 'yes'}
                onClick={() => setHelpful('yes')}
                className={`inline-flex min-h-11 items-center rounded-md border px-5 py-2 text-sm font-medium ${
                  helpful === 'yes'
                    ? 'border-action-primary bg-action-primary text-content-on-primary'
                    : 'border-border-default bg-bg-surface text-content-primary'
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                aria-pressed={helpful === 'no'}
                onClick={() => setHelpful('no')}
                className={`inline-flex min-h-11 items-center rounded-md border px-5 py-2 text-sm font-medium ${
                  helpful === 'no'
                    ? 'border-action-primary bg-action-primary text-content-on-primary'
                    : 'border-border-default bg-bg-surface text-content-primary'
                }`}
              >
                No
              </button>
            </div>

            {helpful ? (
              <div className="space-y-3">
                <label
                  htmlFor="article-feedback-comment"
                  className="block text-sm font-medium text-content-primary"
                >
                  Tell us more (optional)
                </label>
                <textarea
                  id="article-feedback-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full rounded-md border border-border-default bg-bg-surface p-3 text-sm text-content-primary"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-5 py-2 text-sm font-medium text-content-on-primary"
                >
                  Submit feedback
                </button>
              </div>
            ) : null}
          </form>
        )}
      </section>
    </div>
  );
}

'use client';

import { useState } from 'react';

export function PrivacyClient() {
  const [analyticsConsent, setAnalyticsConsent] = useState(false);
  const [personalizationConsent, setPersonalizationConsent] = useState(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [deleteStep, setDeleteStep] = useState<'idle' | 'confirm' | 'deleted'>('idle');

  function handleExport() {
    setExportStatus('Your personal data archive (JSON) is ready and has been queued.');
  }

  return (
    <div className="space-y-6">
      <section
        aria-labelledby="data-collected-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="data-collected-heading" className="text-lg font-semibold text-content-primary">
          Data we collect &amp; why
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-content-secondary">
          <li>
            <strong>Account profile (Required):</strong> Your name and contact details to issue
            certificates and send transactional updates.
          </li>
          <li>
            <strong>Service records (Required):</strong> Submitted forms and payment receipts for
            legal and audit verification.
          </li>
          <li>
            <strong>Usage analytics (Optional):</strong> Anonymized performance metrics to improve
            slow-network reliability.
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="consent-controls-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="consent-controls-heading" className="text-lg font-semibold text-content-primary">
          Granular privacy controls
        </h2>
        <div className="mt-4 space-y-4">
          <label className="flex items-start gap-3 text-sm text-content-primary">
            <input
              type="checkbox"
              checked={analyticsConsent}
              onChange={(e) => setAnalyticsConsent(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-border-default"
            />
            <span>Allow anonymized performance analytics (optional, never includes PII)</span>
          </label>
          <label className="flex items-start gap-3 text-sm text-content-primary">
            <input
              type="checkbox"
              checked={personalizationConsent}
              onChange={(e) => setPersonalizationConsent(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-border-default"
            />
            <span>Remember recently used services across devices (optional)</span>
          </label>
        </div>
      </section>

      <section
        aria-labelledby="data-export-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="data-export-heading" className="text-lg font-semibold text-content-primary">
          Export your data
        </h2>
        <p className="mt-1 text-sm text-content-secondary">
          Download a copy of your profile, application history, and support cases.
        </p>
        <div className="mt-4">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex min-h-11 items-center rounded-md border border-action-secondary-border bg-bg-surface px-5 py-2 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
          >
            Request data export
          </button>
          {exportStatus ? (
            <p role="status" className="mt-3 text-sm text-success-fg">
              {exportStatus}
            </p>
          ) : null}
        </div>
      </section>

      <section
        aria-labelledby="delete-account-heading"
        className="rounded-lg border border-border-strong bg-error-bg p-6 text-error-fg"
      >
        <h2 id="delete-account-heading" className="text-lg font-semibold">
          Delete account permanently
        </h2>
        <p className="mt-1 text-sm">
          Warning: Account deletion is irreversible. All saved drafts, preferences, and active
          sessions will be permanently removed.
        </p>

        {deleteStep === 'idle' ? (
          <button
            type="button"
            onClick={() => setDeleteStep('confirm')}
            className="mt-4 inline-flex min-h-11 items-center rounded-md border border-border-strong bg-bg-surface px-5 py-2 text-sm font-medium text-error-fg"
          >
            Delete my account
          </button>
        ) : null}

        {deleteStep === 'confirm' ? (
          <div className="mt-4 space-y-3 rounded border border-border-strong bg-bg-surface p-4 text-content-primary">
            <p className="text-sm font-semibold">Are you sure? This action cannot be undone.</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setDeleteStep('deleted')}
                className="inline-flex min-h-11 items-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary"
              >
                Confirm permanent deletion
              </button>
              <button
                type="button"
                onClick={() => setDeleteStep('idle')}
                className="inline-flex min-h-11 items-center rounded-md border border-border-default bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : null}

        {deleteStep === 'deleted' ? (
          <p role="status" className="mt-3 text-sm font-semibold">
            Account deletion request confirmed.
          </p>
        ) : null}
      </section>
    </div>
  );
}

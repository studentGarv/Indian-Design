'use client';

import { useState } from 'react';

interface TaskActionClientProps {
  taskTitle: string;
  feeInr: number;
}

export function TaskActionClient({ taskTitle, feeInr }: TaskActionClientProps) {
  const [acknowledged, setAcknowledged] = useState(false);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!acknowledged || !fullName.trim() || !contact.trim()) return;
    const ref = `APP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(ref);
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-lg border border-border-strong bg-success-bg p-6 text-success-fg"
      >
        <h3 className="text-lg font-semibold">Application initiated</h3>
        <p className="mt-2 text-sm">
          Your request for <strong>{taskTitle}</strong> has been registered.
        </p>
        <p className="mt-2 text-sm">
          Reference number: <span className="font-mono font-semibold">{submittedRef}</span>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-border-default bg-bg-surface p-6"
    >
      <h3 className="text-lg font-semibold text-content-primary">Start {taskTitle}</h3>
      <div>
        <label htmlFor="task-full-name" className="block text-sm font-medium text-content-primary">
          Full name
        </label>
        <input
          id="task-full-name"
          type="text"
          required
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-1 block min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-3 py-2 text-sm text-content-primary"
        />
      </div>

      <div>
        <label htmlFor="task-contact" className="block text-sm font-medium text-content-primary">
          Mobile number or email
        </label>
        <input
          id="task-contact"
          type="text"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className="mt-1 block min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-3 py-2 text-sm text-content-primary"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="task-acknowledge"
          type="checkbox"
          required
          checked={acknowledged}
          onChange={(e) => setAcknowledged(e.target.checked)}
          className="mt-1 h-5 w-5 rounded border-border-default"
        />
        <label htmlFor="task-acknowledge" className="text-sm text-content-secondary">
          I have reviewed the eligibility criteria, {feeInr === 0 ? 'zero fee' : `₹${feeInr} fee`},
          terms, and limitations above.
        </label>
      </div>

      <button
        type="submit"
        disabled={!acknowledged}
        className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-6 py-2.5 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover disabled:opacity-50"
      >
        Confirm &amp; proceed
      </button>
    </form>
  );
}

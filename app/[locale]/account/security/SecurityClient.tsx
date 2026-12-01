'use client';

import { useState } from 'react';

interface ActiveSession {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

const INITIAL_SESSIONS: ActiveSession[] = [
  {
    id: 'sess-current',
    device: 'Chrome on Android',
    location: 'Bengaluru, IN',
    lastActive: 'Active now',
    current: true,
  },
  {
    id: 'sess-desktop',
    device: 'Firefox on Windows',
    location: 'Pune, IN',
    lastActive: '2 days ago',
    current: false,
  },
];

export function SecurityClient() {
  const [sessions, setSessions] = useState<ActiveSession[]>(INITIAL_SESSIONS);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  function revokeSession(id: string) {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className="space-y-6">
      <section
        aria-labelledby="active-sessions-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="active-sessions-heading" className="text-lg font-semibold text-content-primary">
          Active sessions
        </h2>
        <ul className="mt-4 space-y-3">
          {sessions.map((sess) => (
            <li
              key={sess.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded border border-border-default bg-bg-surface-subtle p-4 text-sm"
            >
              <div>
                <p className="font-medium text-content-primary">
                  {sess.device} {sess.current ? '(Current session)' : ''}
                </p>
                <p className="text-xs text-content-secondary">
                  {sess.location} · {sess.lastActive}
                </p>
              </div>
              {!sess.current ? (
                <button
                  type="button"
                  onClick={() => revokeSession(sess.id)}
                  className="inline-flex min-h-11 items-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-1.5 text-sm font-medium text-error-fg hover:bg-error-bg"
                >
                  Revoke session
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="two-factor-heading"
        className="rounded-lg border border-border-default bg-bg-surface p-6"
      >
        <h2 id="two-factor-heading" className="text-lg font-semibold text-content-primary">
          Two-factor authentication (Optional)
        </h2>
        <p className="mt-1 text-sm text-content-secondary">
          Add an extra verification step when signing in from a new device.
        </p>
        <div className="mt-4">
          <button
            type="button"
            aria-pressed={twoFactorEnabled}
            onClick={() => setTwoFactorEnabled((prev) => !prev)}
            className="inline-flex min-h-11 items-center rounded-md bg-action-primary px-5 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover"
          >
            {twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
          </button>
        </div>
      </section>
    </div>
  );
}

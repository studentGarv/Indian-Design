'use client';

import { useState } from 'react';
import Link from 'next/link';

export function RecoverAccessClient({ locale, returnUrl }: { locale: string; returnUrl: string }) {
  const [step, setStep] = useState<'identify' | 'reset' | 'done'>('identify');
  const [channel, setChannel] = useState<'email' | 'phone'>('email');
  const [contact, setContact] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function handleIdentify(e: React.FormEvent) {
    e.preventDefault();
    if (!contact.trim()) return;
    setStep('reset');
  }

  function handleReset(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword.length < 8) return;
    setStep('done');
  }

  if (step === 'done') {
    return (
      <div role="status" className="space-y-4 rounded-md bg-success-bg p-5 text-success-fg">
        <h2 className="text-lg font-semibold">Password reset successful</h2>
        <p className="text-sm">
          Your account access has been restored. You can now sign in and return to your previous
          page.
        </p>
        <Link
          href={`/${locale}/sign-in?returnUrl=${encodeURIComponent(returnUrl)}`}
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-action-primary px-5 py-2 text-sm font-medium text-content-on-primary"
        >
          Continue to sign in
        </Link>
      </div>
    );
  }

  if (step === 'reset') {
    return (
      <form onSubmit={handleReset} className="space-y-4">
        <p className="text-sm text-content-secondary">
          Identity verified for <strong>{contact}</strong>. Choose a new password (minimum 8
          characters).
        </p>
        <div>
          <label
            htmlFor="recover-new-password"
            className="block text-sm font-medium text-content-primary"
          >
            New password
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id="recover-new-password"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={8}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="min-h-11 flex-1 rounded-md border border-border-default bg-bg-surface px-3 py-2 text-base text-content-primary"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="inline-flex min-h-11 items-center rounded-md border border-action-secondary-border bg-bg-surface px-3 text-sm font-medium text-content-primary"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-action-primary px-6 py-2.5 text-base font-medium text-content-on-primary hover:bg-action-primary-hover"
        >
          Reset password
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleIdentify} className="space-y-4">
      <fieldset>
        <legend className="text-sm font-medium text-content-primary">Verification method</legend>
        <div className="mt-2 flex gap-4 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="recovery-channel"
              checked={channel === 'email'}
              onChange={() => setChannel('email')}
              className="h-4 w-4"
            />
            <span>Email</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="recovery-channel"
              checked={channel === 'phone'}
              onChange={() => setChannel('phone')}
              className="h-4 w-4"
            />
            <span>Mobile number</span>
          </label>
        </div>
      </fieldset>

      <div>
        <label htmlFor="recover-contact" className="block text-sm font-medium text-content-primary">
          {channel === 'email' ? 'Registered email address' : 'Registered mobile number'}
        </label>
        <input
          id="recover-contact"
          type={channel === 'email' ? 'email' : 'tel'}
          required
          inputMode={channel === 'email' ? 'email' : 'tel'}
          autoComplete={channel === 'email' ? 'email' : 'tel'}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className="mt-1 min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-3 py-2 text-base text-content-primary"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-action-primary px-6 py-2.5 text-base font-medium text-content-on-primary hover:bg-action-primary-hover"
      >
        Verify identity
      </button>
    </form>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export function SignInClient({ locale, returnUrl }: { locale: string; returnUrl: string }) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const result = await signIn('credentials', {
        identifier,
        password,
        redirect: false,
        callbackUrl: returnUrl,
      });

      if (result?.error) {
        setErrorMsg('Invalid credentials. Please check your email/mobile number and password.');
        return;
      }

      router.push(returnUrl);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="signin-identifier"
          className="block text-sm font-medium text-content-primary"
        >
          Email address or mobile number
        </label>
        <input
          id="signin-identifier"
          type="text"
          required
          autoComplete="username"
          inputMode="email"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          className="mt-1 min-h-11 w-full rounded-md border border-border-default bg-bg-surface px-3 py-2 text-base text-content-primary"
        />
      </div>

      <div>
        <label htmlFor="signin-password" className="block text-sm font-medium text-content-primary">
          Password
        </label>
        <div className="mt-1 flex gap-2">
          <input
            id="signin-password"
            type={showPassword ? 'text' : 'password'}
            required
            minLength={8}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="min-h-11 flex-1 rounded-md border border-border-default bg-bg-surface px-3 py-2 text-base text-content-primary"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="inline-flex min-h-11 items-center rounded-md border border-action-secondary-border bg-bg-surface px-3 text-sm font-medium text-content-primary hover:bg-bg-surface-subtle"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {errorMsg ? (
        <p role="alert" className="rounded bg-error-bg p-3 text-sm text-error-fg">
          {errorMsg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-action-primary px-6 py-2.5 text-base font-medium text-content-on-primary hover:bg-action-primary-hover disabled:opacity-50"
      >
        {submitting ? 'Signing in…' : 'Sign in'}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-sm">
        <Link
          href={`/${locale}/recover-access?returnUrl=${encodeURIComponent(returnUrl)}`}
          className="text-link underline"
        >
          Forgot password or recover access?
        </Link>
        <Link href={`/${locale}`} className="text-content-secondary underline">
          Return to home
        </Link>
      </div>
    </form>
  );
}

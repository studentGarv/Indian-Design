'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { ArrowRight, Eye, EyeOff, KeyRound, UserRound } from 'lucide-react';

export function SignInClient({ locale, returnUrl }: { locale: string; returnUrl: string }) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [identifierError, setIdentifierError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const serverErrorRef = useRef<HTMLDivElement>(null);

  function validateIdentifier(value: string) {
    return value.trim() ? null : 'Enter your registered email address or mobile number.';
  }

  function validatePassword(value: string) {
    if (!value) return 'Enter your password.';
    if (value.length < 8) return 'Enter a password with at least 8 characters.';
    return null;
  }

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
        window.requestAnimationFrame(() => serverErrorRef.current?.focus());
        return;
      }

      router.push(returnUrl);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      action="/api/auth/callback/credentials"
      method="post"
      onSubmit={handleSubmit}
      className="auth-form"
      aria-labelledby="sign-in-heading"
      aria-busy={submitting}
    >
      <div className="auth-field">
        <label htmlFor="signin-identifier">Email address or mobile number</label>
        <p id="signin-identifier-hint" className="auth-field__hint">
          Enter the same detail used when the account was created.
        </p>
        <div className="auth-input-wrap">
          <UserRound aria-hidden="true" size={19} />
          <input
            id="signin-identifier"
            name="identifier"
            type="text"
            required
            autoComplete="username"
            enterKeyHint="next"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-describedby={
              identifierError
                ? 'signin-identifier-hint signin-identifier-error'
                : 'signin-identifier-hint'
            }
            aria-invalid={identifierError ? 'true' : 'false'}
            value={identifier}
            onBlur={(event) => setIdentifierError(validateIdentifier(event.currentTarget.value))}
            onInvalid={(event) => {
              event.preventDefault();
              setIdentifierError(validateIdentifier(event.currentTarget.value));
            }}
            onChange={(event) => {
              setIdentifier(event.target.value);
              if (identifierError) setIdentifierError(validateIdentifier(event.target.value));
              if (errorMsg) setErrorMsg(null);
            }}
          />
        </div>
        {identifierError ? (
          <p id="signin-identifier-error" className="auth-field__error">
            <span aria-hidden="true">!</span> {identifierError}
          </p>
        ) : null}
      </div>

      <div className="auth-field">
        <div className="auth-field__label-row">
          <label htmlFor="signin-password">Password</label>
          <Link href={`/${locale}/recover-access?returnUrl=${encodeURIComponent(returnUrl)}`}>
            Forgot password?
          </Link>
        </div>
        <p id="signin-password-hint" className="auth-field__hint">
          Passwords are case-sensitive. Pasting from a password manager is supported.
        </p>
        <div className="auth-input-wrap auth-input-wrap--password">
          <KeyRound aria-hidden="true" size={19} />
          <input
            id="signin-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            required
            minLength={8}
            autoComplete="current-password"
            enterKeyHint="done"
            aria-describedby={
              passwordError ? 'signin-password-hint signin-password-error' : 'signin-password-hint'
            }
            aria-invalid={passwordError ? 'true' : 'false'}
            value={password}
            onBlur={(event) => setPasswordError(validatePassword(event.currentTarget.value))}
            onInvalid={(event) => {
              event.preventDefault();
              setPasswordError(validatePassword(event.currentTarget.value));
            }}
            onChange={(event) => {
              setPassword(event.target.value);
              if (passwordError) setPasswordError(validatePassword(event.target.value));
              if (errorMsg) setErrorMsg(null);
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="auth-password-toggle"
          >
            {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </button>
        </div>
        {passwordError ? (
          <p id="signin-password-error" className="auth-field__error">
            <span aria-hidden="true">!</span> {passwordError}
          </p>
        ) : null}
      </div>

      {errorMsg ? (
        <div ref={serverErrorRef} role="alert" tabIndex={-1} className="auth-form-alert">
          <strong>We could not sign you in.</strong>
          <span>{errorMsg}</span>
        </div>
      ) : null}

      <button type="submit" disabled={submitting} className="auth-submit">
        <span>{submitting ? 'Checking your details…' : 'Sign in securely'}</span>
        {submitting ? (
          <span className="auth-spinner" aria-hidden="true" />
        ) : (
          <ArrowRight aria-hidden="true" />
        )}
      </button>
      <p className="auth-submit-status" role="status" aria-live="polite">
        {submitting ? 'Signing in. Please wait.' : ''}
      </p>

      <div className="auth-form__footer">
        <span>Having trouble accessing your account?</span>
        <Link href={`/${locale}/recover-access?returnUrl=${encodeURIComponent(returnUrl)}`}>
          Recover account access
        </Link>
      </div>
    </form>
  );
}

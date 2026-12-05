'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Mail,
  MessageSquareText,
  Phone,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';

type RecoveryStep = 'identify' | 'verify' | 'reset' | 'done';

const stepOrder: RecoveryStep[] = ['identify', 'verify', 'reset', 'done'];
const stepLabels: Record<RecoveryStep, string> = {
  identify: 'Identify',
  verify: 'Verify',
  reset: 'New password',
  done: 'Complete',
};

function maskContact(channel: 'email' | 'phone', value: string) {
  if (channel === 'email') {
    const [name, domain] = value.split('@');
    if (!domain) return value;
    const visible = name.slice(0, Math.min(2, name.length));
    return `${visible}${'•'.repeat(Math.max(2, name.length - visible.length))}@${domain}`;
  }

  const digits = value.replace(/\D/g, '');
  if (digits.length < 4) return value;
  return `••••••${digits.slice(-4)}`;
}

export function RecoverAccessClient({ locale, returnUrl }: { locale: string; returnUrl: string }) {
  const [step, setStep] = useState<RecoveryStep>('identify');
  const [channel, setChannel] = useState<'email' | 'phone'>('email');
  const [contact, setContact] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const currentStepIndex = stepOrder.indexOf(step);

  function moveTo(nextStep: RecoveryStep) {
    setStep(nextStep);
    window.requestAnimationFrame(() => stepHeadingRef.current?.focus());
  }

  function validateContact(value: string) {
    const trimmed = value.trim();
    if (!trimmed) {
      return channel === 'email'
        ? 'Enter your registered email address.'
        : 'Enter your registered mobile number.';
    }
    if (channel === 'email' && !/^\S+@\S+\.\S+$/.test(trimmed)) {
      return 'Enter an email address in the format name@example.in.';
    }
    if (channel === 'phone' && value.replace(/\D/g, '').length < 10) {
      return 'Enter a mobile number with at least 10 digits.';
    }
    return null;
  }

  function validateCode(value: string) {
    return /^\d{6}$/.test(value) ? null : 'Enter the complete 6-digit verification code.';
  }

  function validatePassword(value: string) {
    if (value.length < 8) return 'Use at least 8 characters.';
    if (!/[0-9]/.test(value)) return 'Add at least one number.';
    if (!/[^A-Za-z0-9]/.test(value)) return 'Add at least one special character.';
    return null;
  }

  function handleIdentify(e: React.FormEvent) {
    e.preventDefault();
    const error = validateContact(contact);
    setContactError(error);
    if (error) return;
    setStatusMessage(
      `If an account matches, a verification code has been sent to ${maskContact(channel, contact)}.`
    );
    moveTo('verify');
  }

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    const error = validateCode(code);
    setCodeError(error);
    if (error) return;
    setStatusMessage('Identity verified. You can now create a new password.');
    moveTo('reset');
  }

  function handleReset(e: React.FormEvent) {
    e.preventDefault();
    const error = validatePassword(newPassword);
    setPasswordError(error);
    if (error) return;
    setStatusMessage('Your password has been reset successfully.');
    moveTo('done');
  }

  function resendCode() {
    setCode('');
    setCodeError(null);
    setStatusMessage(`A fresh verification code was sent to ${maskContact(channel, contact)}.`);
  }

  return (
    <div className="recovery-flow">
      <nav className="recovery-progress" aria-label="Account recovery progress">
        <ol>
          {stepOrder.map((item, index) => {
            const isComplete = index < currentStepIndex || step === 'done';
            const isCurrent = item === step;
            return (
              <li
                key={item}
                className={isComplete ? 'is-complete' : isCurrent ? 'is-current' : undefined}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span>{isComplete ? <Check aria-hidden="true" /> : index + 1}</span>
                <small>{stepLabels[item]}</small>
              </li>
            );
          })}
        </ol>
      </nav>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>

      {step === 'identify' ? (
        <section className="recovery-step" aria-labelledby="recovery-identify-heading">
          <div className="recovery-step__heading">
            <span>Step 1 of 3</span>
            <h3 id="recovery-identify-heading" ref={stepHeadingRef} tabIndex={-1}>
              Find your account
            </h3>
            <p>Choose where you can safely receive a one-time verification code.</p>
          </div>

          <form onSubmit={handleIdentify} className="auth-form" noValidate>
            <fieldset className="recovery-channel">
              <legend>Send the code by</legend>
              <div>
                <label>
                  <input
                    type="radio"
                    name="recovery-channel"
                    value="email"
                    checked={channel === 'email'}
                    onChange={() => {
                      setChannel('email');
                      setContact('');
                      setContactError(null);
                    }}
                  />
                  <Mail aria-hidden="true" />
                  <span>
                    <strong>Email</strong>
                    Use your inbox
                  </span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="recovery-channel"
                    value="phone"
                    checked={channel === 'phone'}
                    onChange={() => {
                      setChannel('phone');
                      setContact('');
                      setContactError(null);
                    }}
                  />
                  <Phone aria-hidden="true" />
                  <span>
                    <strong>Mobile</strong>
                    Use an SMS code
                  </span>
                </label>
              </div>
            </fieldset>

            <div className="auth-field">
              <label htmlFor="recover-contact">
                {channel === 'email' ? 'Registered email address' : 'Registered mobile number'}
              </label>
              <p id="recover-contact-hint" className="auth-field__hint">
                We use this only to locate and verify your account.
              </p>
              <div className="auth-input-wrap">
                {channel === 'email' ? (
                  <Mail aria-hidden="true" size={19} />
                ) : (
                  <Phone aria-hidden="true" size={19} />
                )}
                <input
                  id="recover-contact"
                  name="contact"
                  type={channel === 'email' ? 'email' : 'tel'}
                  required
                  inputMode={channel === 'email' ? 'email' : 'tel'}
                  autoComplete={channel === 'email' ? 'email' : 'tel'}
                  enterKeyHint="next"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-describedby={
                    contactError
                      ? 'recover-contact-hint recover-contact-error'
                      : 'recover-contact-hint'
                  }
                  aria-invalid={contactError ? 'true' : 'false'}
                  value={contact}
                  onBlur={(event) => setContactError(validateContact(event.currentTarget.value))}
                  onChange={(event) => {
                    setContact(event.target.value);
                    if (contactError) setContactError(validateContact(event.target.value));
                  }}
                />
              </div>
              {contactError ? (
                <p id="recover-contact-error" className="auth-field__error">
                  <span aria-hidden="true">!</span> {contactError}
                </p>
              ) : null}
            </div>

            <button type="submit" className="auth-submit">
              <span>Send verification code</span>
              <ArrowRight aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : null}

      {step === 'verify' ? (
        <section className="recovery-step" aria-labelledby="recovery-verify-heading">
          <div className="recovery-step__heading">
            <span>Step 2 of 3</span>
            <h3 id="recovery-verify-heading" ref={stepHeadingRef} tabIndex={-1}>
              Enter the verification code
            </h3>
            <p>
              We sent a 6-digit code to <strong>{maskContact(channel, contact)}</strong>.
            </p>
          </div>

          <form onSubmit={handleVerify} className="auth-form" noValidate>
            <div className="auth-field">
              <label htmlFor="recover-code">6-digit verification code</label>
              <p id="recover-code-hint" className="auth-field__hint">
                Enter or paste the complete code. For this scaffold demo, any six digits continue.
              </p>
              <div className="auth-input-wrap auth-input-wrap--code">
                <MessageSquareText aria-hidden="true" size={19} />
                <input
                  id="recover-code"
                  name="otp"
                  type="text"
                  required
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  enterKeyHint="next"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-describedby={
                    codeError ? 'recover-code-hint recover-code-error' : 'recover-code-hint'
                  }
                  aria-invalid={codeError ? 'true' : 'false'}
                  value={code}
                  onBlur={(event) => setCodeError(validateCode(event.currentTarget.value))}
                  onChange={(event) => {
                    const numericValue = event.target.value.replace(/\D/g, '').slice(0, 6);
                    setCode(numericValue);
                    if (codeError) setCodeError(validateCode(numericValue));
                  }}
                />
              </div>
              {codeError ? (
                <p id="recover-code-error" className="auth-field__error">
                  <span aria-hidden="true">!</span> {codeError}
                </p>
              ) : null}
            </div>

            <div className="recovery-warning" role="note" aria-label="Verification code safety">
              <ShieldAlert aria-hidden="true" />
              <p>
                Never share this code. Support staff will not ask you to read it aloud or send it in
                a message.
              </p>
            </div>

            <div className="recovery-actions">
              <button
                type="button"
                className="auth-secondary-action"
                onClick={() => moveTo('identify')}
              >
                <ArrowLeft aria-hidden="true" /> Change details
              </button>
              <button type="submit" className="auth-submit">
                <span>Verify code</span>
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <button type="button" className="auth-text-action" onClick={resendCode}>
              <RotateCcw aria-hidden="true" /> Send a new code
            </button>
          </form>
        </section>
      ) : null}

      {step === 'reset' ? (
        <section className="recovery-step" aria-labelledby="recovery-reset-heading">
          <div className="recovery-step__heading">
            <span>Step 3 of 3</span>
            <h3 id="recovery-reset-heading" ref={stepHeadingRef} tabIndex={-1}>
              Create a new password
            </h3>
            <p>Your identity is verified. Choose a password you do not use elsewhere.</p>
          </div>

          <form onSubmit={handleReset} className="auth-form" noValidate>
            <div className="auth-field">
              <label htmlFor="recover-new-password">New password</label>
              <ul id="recover-password-hint" className="auth-password-rules">
                <li className={newPassword.length >= 8 ? 'is-met' : undefined}>
                  <CheckCircle2 aria-hidden="true" /> At least 8 characters
                </li>
                <li className={/[0-9]/.test(newPassword) ? 'is-met' : undefined}>
                  <CheckCircle2 aria-hidden="true" /> At least one number
                </li>
                <li className={/[^A-Za-z0-9]/.test(newPassword) ? 'is-met' : undefined}>
                  <CheckCircle2 aria-hidden="true" /> At least one special character
                </li>
              </ul>
              <div className="auth-input-wrap auth-input-wrap--password">
                <KeyRound aria-hidden="true" size={19} />
                <input
                  id="recover-new-password"
                  name="new-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  pattern="(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}"
                  autoComplete="new-password"
                  enterKeyHint="done"
                  aria-describedby={
                    passwordError
                      ? 'recover-password-hint recover-password-error'
                      : 'recover-password-hint'
                  }
                  aria-invalid={passwordError ? 'true' : 'false'}
                  value={newPassword}
                  onBlur={(event) => setPasswordError(validatePassword(event.currentTarget.value))}
                  onChange={(event) => {
                    setNewPassword(event.target.value);
                    if (passwordError) setPasswordError(validatePassword(event.target.value));
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="auth-password-toggle"
                >
                  {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </button>
              </div>
              {passwordError ? (
                <p id="recover-password-error" className="auth-field__error">
                  <span aria-hidden="true">!</span> {passwordError}
                </p>
              ) : null}
            </div>

            <div className="recovery-actions">
              <button
                type="button"
                className="auth-secondary-action"
                onClick={() => moveTo('verify')}
              >
                <ArrowLeft aria-hidden="true" /> Back
              </button>
              <button type="submit" className="auth-submit">
                <span>Reset password</span>
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {step === 'done' ? (
        <section className="recovery-complete" aria-labelledby="recovery-complete-heading">
          <span className="recovery-complete__mark" aria-hidden="true">
            <CheckCircle2 />
          </span>
          <p className="scaffold-eyebrow">Access restored</p>
          <h3 id="recovery-complete-heading" ref={stepHeadingRef} tabIndex={-1}>
            Your password has been reset
          </h3>
          <p>Sign in with your new password to return to the page you were trying to reach.</p>
          <Link
            href={`/${locale}/sign-in?returnUrl=${encodeURIComponent(returnUrl)}`}
            className="auth-submit"
          >
            <span>Continue to sign in</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </section>
      ) : null}
    </div>
  );
}

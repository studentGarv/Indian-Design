'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react';

interface TaskActionClientProps {
  taskTitle: string;
  feeInr: number;
}

type TouchedFields = {
  fullName: boolean;
  contact: boolean;
  acknowledged: boolean;
};

const contactPattern = /^(?:[6-9][0-9]{9}|[^@\s]+@[^@\s]+\.[^@\s]+)$/;

export function TaskActionClient({ taskTitle, feeInr }: TaskActionClientProps) {
  const [step, setStep] = useState<'details' | 'review'>('details');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [acknowledged, setAcknowledged] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const [touched, setTouched] = useState<TouchedFields>({
    fullName: false,
    contact: false,
    acknowledged: false,
  });
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const fullNameInvalid = touched.fullName && fullName.trim().length < 2;
  const contactInvalid = touched.contact && !contactPattern.test(contact.trim());
  const acknowledgementInvalid = touched.acknowledged && !acknowledged;

  function focusNewStep() {
    window.setTimeout(() => stepHeadingRef.current?.focus(), 0);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step === 'details') {
      setStep('review');
      setAnnouncement('Details complete. Review your application before confirming.');
      focusNewStep();
      return;
    }

    if (!acknowledged) {
      setTouched((current) => ({ ...current, acknowledged: true }));
      setAnnouncement('Please confirm that you reviewed the service requirements.');
      return;
    }

    const reference = `APP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setSubmittedRef(reference);
    window.setTimeout(() => successRef.current?.focus(), 0);
  }

  function returnToDetails() {
    setStep('details');
    setAnnouncement('Returned to your contact details.');
    focusNewStep();
  }

  if (submittedRef) {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="service-form-success">
        <span className="service-form-success__icon" aria-hidden="true">
          <CheckCircle2 size={28} />
        </span>
        <p>Application started</p>
        <h3>Keep this reference safe</h3>
        <code>{submittedRef}</code>
        <span>
          Your request for <strong>{taskTitle}</strong> is registered in this demonstration.
        </span>
        <div className="service-form-success__next">
          <Check aria-hidden="true" size={17} />
          Next: use this number to track the application.
        </div>
      </div>
    );
  }

  return (
    <form
      action="#start-task-heading"
      method="post"
      className="service-application-form"
      onSubmit={handleSubmit}
    >
      <nav className="service-form-progress" aria-label="Application progress">
        <ol>
          <li aria-current={step === 'details' ? 'step' : undefined}>
            <span>1</span> Details
          </li>
          <li aria-current={step === 'review' ? 'step' : undefined}>
            <span>2</span> Review
          </li>
          <li>
            <span>3</span> Reference
          </li>
        </ol>
      </nav>

      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>

      {step === 'details' ? (
        <div className="service-form-step">
          <div className="service-form-step__head">
            <p>1 of 2</p>
            <h3 ref={stepHeadingRef} tabIndex={-1}>
              Your basic details
            </h3>
            <span>Required fields are marked.</span>
          </div>

          <div className="service-form-field">
            <label htmlFor="task-full-name">
              Full name <span aria-hidden="true">*</span>
            </label>
            <span id="task-full-name-hint" className="service-form-hint">
              Use the name shown on your identity document.
            </span>
            <input
              id="task-full-name"
              name="fullName"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              enterKeyHint="next"
              value={fullName}
              aria-invalid={fullNameInvalid}
              aria-describedby={
                fullNameInvalid ? 'task-full-name-hint task-full-name-error' : 'task-full-name-hint'
              }
              onInvalid={() => {
                setTouched((current) => ({ ...current, fullName: true }));
                setAnnouncement('Full name: enter at least two characters.');
              }}
              onBlur={() => setTouched((current) => ({ ...current, fullName: true }))}
              onChange={(event) => setFullName(event.target.value)}
            />
            {fullNameInvalid ? (
              <span id="task-full-name-error" className="service-form-error">
                Error: enter at least two characters.
              </span>
            ) : null}
          </div>

          <div className="service-form-field">
            <label htmlFor="task-contact">
              Mobile number or email <span aria-hidden="true">*</span>
            </label>
            <span id="task-contact-hint" className="service-form-hint">
              Enter a 10-digit Indian mobile number or an email address.
            </span>
            <input
              id="task-contact"
              name="contact"
              type="text"
              required
              pattern="(?:[6-9][0-9]{9}|[^@ ]+@[^@ ]+[.][^@ ]+)"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={contact}
              aria-invalid={contactInvalid}
              aria-describedby={
                contactInvalid ? 'task-contact-hint task-contact-error' : 'task-contact-hint'
              }
              onInvalid={() => {
                setTouched((current) => ({ ...current, contact: true }));
                setAnnouncement('Contact: enter a valid mobile number or email address.');
              }}
              onBlur={() => setTouched((current) => ({ ...current, contact: true }))}
              onChange={(event) => setContact(event.target.value)}
            />
            {contactInvalid ? (
              <span id="task-contact-error" className="service-form-error">
                Error: enter a 10-digit mobile number or a complete email address.
              </span>
            ) : null}
          </div>

          <button
            className="service-button service-button--primary service-form-next"
            type="submit"
          >
            Review details <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
      ) : (
        <div className="service-form-step">
          <div className="service-form-step__head">
            <p>2 of 2</p>
            <h3 ref={stepHeadingRef} tabIndex={-1}>
              Review and confirm
            </h3>
            <span>Check the details before starting the application.</span>
          </div>

          <dl className="service-form-review">
            <div>
              <dt>Full name</dt>
              <dd>{fullName}</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>{contact}</dd>
            </div>
            <div>
              <dt>Fee due now</dt>
              <dd>{feeInr === 0 ? '₹0 · Free' : `₹${feeInr}`}</dd>
            </div>
          </dl>

          <div className="service-form-check">
            <input
              id="task-acknowledge"
              name="acknowledge"
              type="checkbox"
              required
              checked={acknowledged}
              aria-invalid={acknowledgementInvalid}
              aria-describedby={acknowledgementInvalid ? 'task-acknowledge-error' : undefined}
              onInvalid={() => {
                setTouched((current) => ({ ...current, acknowledged: true }));
                setAnnouncement('Please confirm that you reviewed the service requirements.');
              }}
              onChange={(event) => {
                setAcknowledged(event.target.checked);
                setTouched((current) => ({ ...current, acknowledged: true }));
              }}
            />
            <label htmlFor="task-acknowledge">
              I reviewed the eligibility, documents, {feeInr === 0 ? 'zero fee' : `₹${feeInr} fee`},
              terms, and limitations.
            </label>
          </div>
          {acknowledgementInvalid ? (
            <span id="task-acknowledge-error" className="service-form-error">
              Error: confirm this statement to continue.
            </span>
          ) : null}

          <div className="service-form-actions">
            <button className="service-button" type="button" onClick={returnToDetails}>
              <ArrowLeft aria-hidden="true" size={18} /> Edit details
            </button>
            <button className="service-button service-button--primary" type="submit">
              Confirm &amp; start
            </button>
          </div>
        </div>
      )}
    </form>
  );
}

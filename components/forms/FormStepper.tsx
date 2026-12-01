'use client';

import React, { useRef, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils/cn';
import { LiveRegion, useFocusTrap, useReturnFocus } from '@/lib/accessibility';

export interface FormStepperStep {
  id: string;
  label: string;
}

export interface FormStepperProps {
  currentStep: number;
  steps: FormStepperStep[];
  onBack?: () => void;
  onNext?: () => void;
  onCancel?: () => void;
  hasUnsavedData?: boolean;
  isSubmitting?: boolean;
  nextLabel?: string;
  submitLabel?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Multi-step form stepper with token-mapped progress bar, LiveRegion step
 * announcements, gated Next navigation, and cancel confirmation dialog when
 * unsaved data exists.
 */
export function FormStepper({
  currentStep,
  steps,
  onBack,
  onNext,
  onCancel,
  hasUnsavedData = false,
  isSubmitting = false,
  nextLabel = 'Next',
  submitLabel = 'Submit',
  children,
  className,
}: FormStepperProps): React.ReactElement {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelButtonRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(dialogRef, confirmOpen);
  useReturnFocus(cancelButtonRef, confirmOpen);

  const totalSteps = steps.length;
  const isFirstStep = currentStep <= 0;
  const isLastStep = currentStep >= totalSteps - 1;
  const activeStep = steps[currentStep];
  const progressPercent = totalSteps > 0 ? Math.round(((currentStep + 1) / totalSteps) * 100) : 0;

  const announcement = activeStep
    ? `Step ${currentStep + 1} of ${totalSteps}: ${activeStep.label}`
    : `Step ${currentStep + 1} of ${totalSteps}`;

  const handleCancelClick = () => {
    if (hasUnsavedData) {
      setConfirmOpen(true);
    } else {
      onCancel?.();
    }
  };

  return (
    <div className={cn('space-y-6', className)}>
      <LiveRegion politeness="polite">{announcement}</LiveRegion>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-content-primary">
            Step {currentStep + 1} of {totalSteps}
            {activeStep?.label ? `: ${activeStep.label}` : ''}
          </span>
          <span className="text-xs text-content-secondary">{progressPercent}% complete</span>
        </div>

        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-valuenow={currentStep + 1}
          aria-label="Form progress"
          className="h-2 w-full overflow-hidden rounded-full bg-neutral-200"
        >
          <div
            className="h-full rounded-full bg-action-primary transition-all duration-standard"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <ol className="flex flex-wrap gap-2 text-xs">
          {steps.map((step, index) => {
            const isCurrent = index === currentStep;
            const isCompleted = index < currentStep;
            return (
              <li
                key={step.id}
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'rounded-full px-2.5 py-1 font-medium',
                  isCurrent && 'bg-primary-100 text-primary-900',
                  isCompleted && 'bg-success-bg text-success-fg',
                  !isCurrent && !isCompleted && 'bg-neutral-100 text-content-secondary'
                )}
              >
                {index + 1}. {step.label}
              </li>
            );
          })}
        </ol>
      </div>

      <div>{children}</div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-default pt-4">
        <div className="flex items-center gap-2">
          {!isFirstStep && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-target items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Back
            </button>
          )}
          {onCancel && (
            <button
              ref={cancelButtonRef}
              type="button"
              onClick={handleCancelClick}
              className="inline-flex min-h-target items-center justify-center rounded-md px-3 py-2 text-sm font-medium text-content-secondary hover:text-content-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              Cancel
            </button>
          )}
        </div>

        {isLastStep ? (
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-target items-center justify-center rounded-md bg-action-primary px-5 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {isSubmitting ? 'Submitting…' : submitLabel}
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-target items-center justify-center rounded-md bg-action-primary px-5 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            {nextLabel}
          </button>
        )}
      </div>

      {/* Unsaved data cancel confirmation dialog */}
      <DialogPrimitive.Root open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-modal-backdrop bg-neutral-950/50" />
          <DialogPrimitive.Content
            ref={dialogRef}
            className="fixed left-1/2 top-1/2 z-modal w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border-default bg-bg-surface p-6 shadow-3 focus:outline-none"
          >
            <DialogPrimitive.Title className="text-lg font-semibold text-content-primary">
              Leave this form?
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="mt-2 text-sm text-content-secondary">
              You have unsaved information. Are you sure you want to cancel and discard your current
              progress?
            </DialogPrimitive.Description>
            <div className="mt-5 flex justify-end gap-3">
              <DialogPrimitive.Close asChild>
                <button
                  type="button"
                  className="inline-flex min-h-target items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  Continue editing
                </button>
              </DialogPrimitive.Close>
              <button
                type="button"
                onClick={() => {
                  setConfirmOpen(false);
                  onCancel?.();
                }}
                className="inline-flex min-h-target items-center justify-center rounded-md bg-error-fg px-4 py-2 text-sm font-medium text-content-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                Discard &amp; leave
              </button>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}

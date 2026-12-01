'use client';

import React, { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import {
  useForm,
  type DefaultValues,
  type FieldErrors,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import type { z } from 'zod';
import { cn } from '@/lib/utils/cn';
import { useFocusTrap, useReturnFocus } from '@/lib/accessibility';
import {
  clearDraftLocal,
  loadDraftLocal,
  saveDraftLocal,
} from '@/lib/forms/draft-persistence-client';
import { filterForClientPersistence } from '@/lib/forms/sensitive-fields';
import { useOfflineDetection } from '@/lib/forms/offline-manager';
import type { FormState, FormStepDefinition } from '@/lib/forms/schemas';
import { ErrorSummary, type ErrorSummaryItem } from './ErrorSummary';
import { FormStepper } from './FormStepper';
import { OfflineBanner } from './OfflineBanner';

type FormAction<T extends Record<string, unknown>> =
  | { type: 'SET_STEP'; step: number }
  | { type: 'SET_STEP_VALIDITY'; step: number; valid: boolean }
  | { type: 'UPDATE_DATA'; data: Partial<T> }
  | { type: 'SET_DRAFT_STATUS'; status: FormState<T>['draftStatus'] }
  | { type: 'SET_SUBMIT_STATUS'; status: FormState<T>['submitStatus'] }
  | { type: 'SET_SERVER_ERRORS'; errors: Record<string, string> }
  | { type: 'RESET'; totalSteps: number; formId: string };

export function formStateReducer<T extends Record<string, unknown>>(
  state: FormState<T>,
  action: FormAction<T>
): FormState<T> {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.step };
    case 'SET_STEP_VALIDITY':
      return {
        ...state,
        stepValidity: { ...state.stepValidity, [action.step]: action.valid },
      };
    case 'UPDATE_DATA':
      return { ...state, data: { ...state.data, ...action.data } };
    case 'SET_DRAFT_STATUS':
      return { ...state, draftStatus: action.status };
    case 'SET_SUBMIT_STATUS':
      return { ...state, submitStatus: action.status };
    case 'SET_SERVER_ERRORS':
      return { ...state, serverErrors: action.errors };
    case 'RESET':
      return {
        formId: action.formId,
        currentStep: 0,
        totalSteps: action.totalSteps,
        stepValidity: {},
        data: {},
        draftStatus: 'idle',
        submitStatus: 'idle',
        serverErrors: {},
      };
    default:
      return state;
  }
}

export interface MultiStepSubmitResult {
  ok: boolean;
  fieldErrors?: Record<string, string>;
}

export interface MultiStepControllerProps<T extends FieldValues> {
  formId: string;
  steps: FormStepDefinition[];
  schema: z.ZodType<T>;
  defaultValues?: DefaultValues<T>;
  isAuthenticated?: boolean;
  onSubmit: (data: T) => Promise<MultiStepSubmitResult | void>;
  onCancel?: () => void;
  renderStep: (stepIndex: number, methods: UseFormReturn<T>) => React.ReactNode;
  fieldLabels?: Record<string, string>;
  className?: string;
}

/**
 * MultiStepController orchestrates React Hook Form (onBlur validation),
 * per-step Zod validation gates, ErrorSummary focus management,
 * guest/authenticated draft persistence with sensitive-field exclusion,
 * and offline auto-save + automatic retry on reconnection.
 */
export function MultiStepController<T extends FieldValues>({
  formId,
  steps,
  schema,
  defaultValues,
  isAuthenticated = false,
  onSubmit,
  onCancel,
  renderStep,
  fieldLabels = {},
  className,
}: MultiStepControllerProps<T>): React.ReactElement {
  const [state, dispatch] = useReducer(formStateReducer<T>, {
    formId,
    currentStep: 0,
    totalSteps: steps.length,
    stepValidity: {},
    data: (defaultValues ?? {}) as Partial<T>,
    draftStatus: 'idle',
    submitStatus: 'idle',
    serverErrors: {},
  });

  const [submitAttempt, setSubmitAttempt] = useState(0);
  const [resumePromptOpen, setResumePromptOpen] = useState(false);
  const [pendingDraft, setPendingDraft] = useState<{
    data: Record<string, unknown>;
    step: number;
  } | null>(null);
  const resumeDialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLDivElement>(null);

  useFocusTrap(resumeDialogRef, resumePromptOpen);
  useReturnFocus(returnFocusRef, resumePromptOpen);

  const { isOffline, hasPendingRetry, queueRetry } = useOfflineDetection();

  const methods = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: 'onBlur',
  });

  const {
    handleSubmit,
    getValues,
    reset,
    setError,
    trigger,
    formState: { errors, isDirty },
  } = methods;

  // Check for existing draft on mount
  useEffect(() => {
    let active = true;

    async function checkDraft() {
      if (isAuthenticated) {
        try {
          const res = await fetch(`/api/drafts/${encodeURIComponent(formId)}`);
          if (res.ok && active) {
            const json = (await res.json()) as {
              draft?: { data: Record<string, unknown>; step: number };
            };
            if (json.draft && Object.keys(json.draft.data).length > 0) {
              setPendingDraft({ data: json.draft.data, step: json.draft.step });
              setResumePromptOpen(true);
              return;
            }
          }
        } catch {
          // Fall back to local draft check if network fails
        }
      }

      const local = loadDraftLocal(formId);
      if (local && active && Object.keys(local.data).length > 0) {
        setPendingDraft({ data: local.data, step: local.step });
        setResumePromptOpen(true);
      }
    }

    void checkDraft();
    return () => {
      active = false;
    };
  }, [formId, isAuthenticated]);

  const persistDraft = useCallback(
    async (stepIndex: number) => {
      const currentValues = getValues() as Record<string, unknown>;
      const safeData = filterForClientPersistence(currentValues);
      dispatch({ type: 'UPDATE_DATA', data: safeData as Partial<T> });
      dispatch({ type: 'SET_DRAFT_STATUS', status: 'saving' });

      // Always save locally when offline or guest
      saveDraftLocal(formId, safeData, stepIndex);

      if (isAuthenticated && !isOffline) {
        try {
          await fetch('/api/drafts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              formId,
              data: safeData,
              step: stepIndex,
            }),
          });
        } catch {
          // Local draft already persisted
        }
      }

      dispatch({ type: 'SET_DRAFT_STATUS', status: 'saved' });
    },
    [formId, getValues, isAuthenticated, isOffline]
  );

  const clearAllDrafts = useCallback(async () => {
    clearDraftLocal(formId);
    if (isAuthenticated && !isOffline) {
      try {
        await fetch(`/api/drafts/${encodeURIComponent(formId)}`, {
          method: 'DELETE',
        });
      } catch {
        // Ignore network failure on cleanup
      }
    }
  }, [formId, isAuthenticated, isOffline]);

  const handleResumeDraft = () => {
    if (pendingDraft) {
      reset({
        ...(defaultValues as Record<string, unknown>),
        ...pendingDraft.data,
      } as DefaultValues<T>);
      dispatch({
        type: 'SET_STEP',
        step: Math.min(pendingDraft.step, Math.max(steps.length - 1, 0)),
      });
      dispatch({ type: 'SET_DRAFT_STATUS', status: 'restored' });
    }
    setResumePromptOpen(false);
  };

  const handleStartFresh = async () => {
    setPendingDraft(null);
    setResumePromptOpen(false);
    await clearAllDrafts();
    reset(defaultValues);
    dispatch({ type: 'RESET', formId, totalSteps: steps.length });
  };

  const handleNextStep = async () => {
    const activeStep = steps[state.currentStep];
    if (!activeStep) return;

    // Validate current step fields via Zod step schema and React Hook Form
    const values = getValues() as Record<string, unknown>;
    const stepResult = activeStep.schema.safeParse(values);

    const rhfValid = await trigger(activeStep.fields as Path<T>[]);

    if (!stepResult.success || !rhfValid) {
      if (!stepResult.success) {
        for (const issue of stepResult.error.issues) {
          const fieldName = String(issue.path[0] ?? '');
          if (fieldName) {
            setError(fieldName as Path<T>, {
              type: 'manual',
              message: issue.message,
            });
          }
        }
      }
      dispatch({ type: 'SET_STEP_VALIDITY', step: state.currentStep, valid: false });
      setSubmitAttempt((c) => c + 1);
      return;
    }

    dispatch({ type: 'SET_STEP_VALIDITY', step: state.currentStep, valid: true });
    const nextStep = Math.min(state.currentStep + 1, steps.length - 1);
    await persistDraft(nextStep);
    dispatch({ type: 'SET_STEP', step: nextStep });
  };

  const handleBackStep = () => {
    const prevStep = Math.max(state.currentStep - 1, 0);
    dispatch({ type: 'SET_STEP', step: prevStep });
  };

  const executeSubmit = async (data: T) => {
    if (isOffline) {
      saveDraftLocal(formId, data as Record<string, unknown>, state.currentStep);
      dispatch({ type: 'SET_SUBMIT_STATUS', status: 'queued-offline' });
      queueRetry(() => executeSubmit(data));
      return;
    }

    dispatch({ type: 'SET_SUBMIT_STATUS', status: 'submitting' });
    const result = await onSubmit(data);

    if (result && !result.ok && result.fieldErrors) {
      dispatch({ type: 'SET_SERVER_ERRORS', errors: result.fieldErrors });
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as Path<T>, { type: 'server', message });
      }
      dispatch({ type: 'SET_SUBMIT_STATUS', status: 'error' });
      setSubmitAttempt((c) => c + 1);
      return;
    }

    await clearAllDrafts();
    dispatch({ type: 'SET_SUBMIT_STATUS', status: 'submitted' });
  };

  const onInvalidSubmit = (_fieldErrors: FieldErrors<T>) => {
    setSubmitAttempt((c) => c + 1);
  };

  // Auto-save on field blur when offline
  const handleFormBlur = () => {
    if (isOffline) {
      saveDraftLocal(formId, getValues() as Record<string, unknown>, state.currentStep);
    }
  };

  const errorSummaryItems: ErrorSummaryItem[] = Object.entries(errors)
    .filter(([, err]) => Boolean(err?.message))
    .map(([field, err]) => ({
      fieldId: field.replace(/\./g, '-'),
      label: fieldLabels[field],
      message: String(err?.message ?? ''),
    }));

  const stepperSteps = steps.map((s) => ({ id: s.id, label: s.title }));

  return (
    <div className={cn('space-y-4', className)}>
      <OfflineBanner isOffline={isOffline} hasPendingRetry={hasPendingRetry} />

      <form
        noValidate
        onBlur={handleFormBlur}
        onSubmit={handleSubmit(executeSubmit, onInvalidSubmit)}
        className="space-y-6"
      >
        <ErrorSummary errors={errorSummaryItems} submitAttempt={submitAttempt} />

        <FormStepper
          currentStep={state.currentStep}
          steps={stepperSteps}
          onBack={handleBackStep}
          onNext={handleNextStep}
          onCancel={onCancel}
          hasUnsavedData={isDirty}
          isSubmitting={state.submitStatus === 'submitting'}
        >
          {renderStep(state.currentStep, methods)}
        </FormStepper>
      </form>

      {/* Resume progress modal */}
      <DialogPrimitive.Root open={resumePromptOpen} onOpenChange={setResumePromptOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-modal-backdrop bg-neutral-950/50" />
          <DialogPrimitive.Content
            ref={resumeDialogRef}
            className="fixed left-1/2 top-1/2 z-modal w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border-default bg-bg-surface p-6 shadow-3 focus:outline-none"
          >
            <DialogPrimitive.Title className="text-lg font-semibold text-content-primary">
              Resume your progress?
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="mt-2 text-sm text-content-secondary">
              We found a saved draft for this form. Would you like to continue where you left off or
              start fresh?
            </DialogPrimitive.Description>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleStartFresh}
                className="inline-flex min-h-target items-center justify-center rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                Start Fresh
              </button>
              <button
                type="button"
                onClick={handleResumeDraft}
                className="inline-flex min-h-target items-center justify-center rounded-md bg-action-primary px-4 py-2 text-sm font-medium text-content-on-primary hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                Resume
              </button>
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}

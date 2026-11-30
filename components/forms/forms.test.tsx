import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { axe } from 'jest-axe';
import { z } from 'zod';
import { NextRequest } from 'next/server';
import {
  FormField,
  FormStepper,
  ErrorSummary,
  OfflineBanner,
  MultiStepController,
} from './index';
import {
  saveDraftLocal,
  loadDraftLocal,
  clearDraftLocal,
} from '@/lib/forms/draft-persistence-client';
import { POST as postDraft, GET as getDraft } from '@/app/api/drafts/route';
import { DELETE as deleteDraft } from '@/app/api/drafts/[formId]/route';

vi.mock('next-auth', () => ({
  getServerSession: vi.fn(),
}));

import { getServerSession } from 'next-auth';

describe('Stage 7 Form System', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.clearAllMocks();
  });

  it('FormStepper announces step changes via LiveRegion and confirms cancel when dirty', async () => {
    const onCancel = vi.fn();
    const { container } = render(
      <FormStepper
        currentStep={1}
        steps={[
          { id: 's1', label: 'Personal Details' },
          { id: 's2', label: 'Contact Info' },
        ]}
        hasUnsavedData
        onCancel={onCancel}
        onBack={vi.fn()}
        onNext={vi.fn()}
      >
        <p>Step 2 content</p>
      </FormStepper>
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      'Step 2 of 2: Contact Info'
    );
    expect(await axe(container)).toHaveNoViolations();

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.getByText('Leave this form?')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Discard & leave/i }));
    expect(onCancel).toHaveBeenCalled();
  });

  it('ErrorSummary receives focus on submit attempt and links to invalid fields', async () => {
    const { container } = render(
      <ErrorSummary
        submitAttempt={1}
        errors={[
          { fieldId: 'email', label: 'Email', message: 'Email address is required' },
        ]}
      />
    );

    const summary = screen.getByRole('alert');
    expect(summary).toHaveFocus();
    expect(
      screen.getByRole('link', { name: /Email: Email address is required/i })
    ).toHaveAttribute('href', '#email');

    expect(await axe(container)).toHaveNoViolations();
  });

  it('saveDraftLocal excludes sensitive fields from sessionStorage while preserving non-sensitive fields', () => {
    saveDraftLocal('test-form', {
      name: 'Test User',
      password: 'secret123',
      aadhaarNumber: '123456789012',
      ifscCode: 'SBIN0001234',
    });

    const raw = window.sessionStorage.getItem('draft-test-form');
    expect(raw).not.toBeNull();
    expect(raw).not.toContain('secret123');
    expect(raw).not.toContain('123456789012');
    expect(raw).not.toContain('SBIN0001234');
    expect(raw).toContain('Test User');

    const loaded = loadDraftLocal('test-form');
    expect(loaded?.data).toEqual({ name: 'Test User' });

    clearDraftLocal('test-form');
    expect(loadDraftLocal('test-form')).toBeNull();
  });

  it('MultiStepController gates Next step on Zod validation and preserves data on Back', async () => {
    const fullSchema = z.object({
      fullName: z.string().min(2, 'Full name is required'),
      email: z.string().email('Enter a valid email address'),
    });

    const steps = [
      {
        id: 'step-1',
        title: 'Name',
        schema: z.object({ fullName: z.string().min(2, 'Full name is required') }),
        fields: ['fullName'],
      },
      {
        id: 'step-2',
        title: 'Email',
        schema: z.object({ email: z.string().email('Enter a valid email address') }),
        fields: ['email'],
      },
    ];

    const onSubmit = vi.fn().mockResolvedValue({ ok: true });

    render(
      <MultiStepController
        formId="multi-test"
        steps={steps}
        schema={fullSchema}
        defaultValues={{ fullName: '', email: '' }}
        onSubmit={onSubmit}
        renderStep={(stepIndex, methods) =>
          stepIndex === 0 ? (
            <FormField control={methods.control} name="fullName" label="Full Name" required>
              <input type="text" />
            </FormField>
          ) : (
            <FormField control={methods.control} name="email" label="Email" required>
              <input type="email" />
            </FormField>
          )
        }
      />
    );

    // Attempt Next with empty fullName -> blocked
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(await screen.findAllByText(/Full name is required/i)).not.toHaveLength(0);

    // Fill fullName and advance
    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Aarav Sharma' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    await waitFor(() => {
      expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    });

    // Go back and verify data preserved
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Aarav Sharma');
  });

  it('OfflineBanner renders when offline', async () => {
    const { container } = render(<OfflineBanner isOffline hasPendingRetry />);
    expect(screen.getByText('You are currently offline')).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('Draft API routes enforce authentication (401) and persist non-sensitive drafts (201/200)', async () => {
    vi.mocked(getServerSession).mockResolvedValueOnce(null);
    const unauthReq = new NextRequest('http://localhost/api/drafts', {
      method: 'POST',
      body: JSON.stringify({ formId: 'f1', data: { name: 'A' } }),
    });
    const unauthRes = await postDraft(unauthReq);
    expect(unauthRes.status).toBe(401);

    vi.mocked(getServerSession).mockResolvedValue({
      user: { email: 'user@example.in' },
      expires: '2099-01-01',
    });

    const postReq = new NextRequest('http://localhost/api/drafts', {
      method: 'POST',
      body: JSON.stringify({
        formId: 'f1',
        data: { name: 'Priya', password: 'secret', cvv: '999' },
        step: 1,
      }),
    });
    const postRes = await postDraft(postReq);
    expect(postRes.status).toBe(201);
    const postJson = (await postRes.json()) as { draft: { data: Record<string, unknown> } };
    expect(postJson.draft.data).toEqual({ name: 'Priya' });

    const getReq = new NextRequest('http://localhost/api/drafts?formId=f1');
    const getRes = await getDraft(getReq);
    expect(getRes.status).toBe(200);

    const delRes = await deleteDraft(
      new NextRequest('http://localhost/api/drafts/f1', { method: 'DELETE' }),
      { params: { formId: 'f1' } }
    );
    expect(delRes.status).toBe(200);
  });
});

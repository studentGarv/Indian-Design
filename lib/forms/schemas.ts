import { z } from 'zod';

/**
 * Plain-language Zod schemas for common Indian-context form fields.
 * All error messages are specific, non-blaming, and actionable.
 */
export const textFieldSchema = (fieldLabel = 'This field', minLength = 1, maxLength = 250) =>
  z
    .string({ required_error: `${fieldLabel} is required` })
    .trim()
    .min(minLength, `${fieldLabel} must be at least ${minLength} characters`)
    .max(maxLength, `${fieldLabel} must be ${maxLength} characters or fewer`);

export const emailFieldSchema = z
  .string({ required_error: 'Email address is required' })
  .trim()
  .min(1, 'Email address is required')
  .email('Enter an email address in the correct format, like name@example.com');

/**
 * Supports 10-digit Indian mobile numbers starting with 6-9,
 * with optional +91 or 0 prefix and optional spaces/hyphens.
 */
export const indianPhoneSchema = z
  .string({ required_error: 'Mobile number is required' })
  .trim()
  .min(1, 'Mobile number is required')
  .transform((val) => val.replace(/[\s-]/g, ''))
  .refine(
    (val) => /^(?:\+91|0)?[6-9]\d{9}$/.test(val),
    'Enter a valid 10-digit Indian mobile number (for example, 9876543210 or +919876543210)'
  );

export const dateFieldSchema = z
  .string({ required_error: 'Date is required' })
  .trim()
  .min(1, 'Date is required')
  .refine((val) => !Number.isNaN(Date.parse(val)), 'Enter a valid date (YYYY-MM-DD)');

export const fileFieldSchema = (maxBytes = 5 * 1024 * 1024, allowedTypes?: string[]) =>
  z
    .custom<File | null | undefined>((val) => val instanceof File, {
      message: 'Please select a file to upload',
    })
    .refine((file) => !file || file.size <= maxBytes, {
      message: `File size must be ${Math.round(maxBytes / (1024 * 1024))} MB or smaller`,
    })
    .refine(
      (file) => !file || !allowedTypes || allowedTypes.includes(file.type),
      {
        message: 'This file format is not supported',
      }
    );

export interface FormStepDefinition<T extends z.ZodTypeAny = z.ZodTypeAny> {
  id: string;
  title: string;
  description?: string;
  schema: T;
  fields: string[];
}

export interface FormState<T extends Record<string, unknown>> {
  formId: string;
  currentStep: number;
  totalSteps: number;
  stepValidity: Record<number, boolean>;
  data: Partial<T>;
  draftStatus: 'idle' | 'saving' | 'saved' | 'restored' | 'error';
  submitStatus: 'idle' | 'submitting' | 'queued-offline' | 'submitted' | 'error';
  serverErrors: Record<string, string>;
}

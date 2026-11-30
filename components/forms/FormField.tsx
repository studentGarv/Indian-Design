'use client';

import React from 'react';
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import { cn } from '@/lib/utils/cn';

export interface FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  control: Control<TFieldValues>;
  name: TName;
  /** Required accessible label; placeholder text alone is prohibited */
  label: string;
  required?: boolean;
  helpText?: string;
  id?: string;
  rules?: Omit<
    RegisterOptions<TFieldValues, TName>,
    'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'
  >;
  children: React.ReactElement<Record<string, unknown>>;
  className?: string;
}

/**
 * Reusable FormField wrapper that automatically wires label, required/optional
 * suffix, aria-describedby, aria-invalid, and aria-required with React Hook Form.
 */
export function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  required = false,
  helpText,
  id,
  rules,
  children,
  className,
}: FormFieldProps<TFieldValues, TName>): React.ReactElement {
  const {
    field,
    fieldState: { error },
  } = useController({
    control,
    name,
    rules,
  });

  const fieldId = id ?? String(name).replace(/\./g, '-');
  const helpId = `${fieldId}-help`;
  const errorId = `${fieldId}-error`;
  const errorMessage = error?.message;

  const describedByIds: string[] = [];
  if (helpText) {
    describedByIds.push(helpId);
  }
  if (errorMessage) {
    describedByIds.push(errorId);
  }
  const ariaDescribedBy = describedByIds.length > 0 ? describedByIds.join(' ') : undefined;

  const isCheckbox = children.props.type === 'checkbox';

  const childProps: Record<string, unknown> = {
    id: fieldId,
    name: field.name,
    onBlur: (e: unknown) => {
      field.onBlur();
      if (typeof children.props.onBlur === 'function') {
        (children.props.onBlur as (ev: unknown) => void)(e);
      }
    },
    onChange: (e: unknown) => {
      field.onChange(e);
      if (typeof children.props.onChange === 'function') {
        (children.props.onChange as (ev: unknown) => void)(e);
      }
    },
    ref: field.ref,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': Boolean(errorMessage),
    'aria-required': required ? true : undefined,
  };

  if (isCheckbox) {
    childProps.checked = Boolean(field.value);
  } else {
    childProps.value = field.value ?? '';
  }

  return (
    <div className={cn('space-y-1.5', className)}>
      <label
        htmlFor={fieldId}
        className="block text-sm font-medium text-content-primary"
      >
        {label}
        <span className="font-normal text-content-secondary">
          {required ? ' (required)' : ' (optional)'}
        </span>
      </label>

      {helpText && (
        <p id={helpId} className="text-xs text-content-secondary">
          {helpText}
        </p>
      )}

      {React.cloneElement(children, childProps)}

      {errorMessage && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-error-fg"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}

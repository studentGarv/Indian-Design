import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { useForm } from 'react-hook-form';
import { axe } from 'jest-axe';
import { FormField } from './FormField';

interface TestValues {
  email: string;
  notes: string;
}

function TestHarness({
  required = true,
  helpText,
  disabled = false,
}: {
  required?: boolean;
  helpText?: string;
  disabled?: boolean;
}) {
  const { control, handleSubmit } = useForm<TestValues>({
    defaultValues: { email: '', notes: '' },
  });

  return (
    <form onSubmit={handleSubmit(() => {})}>
      <FormField
        control={control}
        name="email"
        label="Email Address"
        required={required}
        helpText={helpText}
        rules={required ? { required: 'Email address is required' } : undefined}
      >
        <input type="email" disabled={disabled} />
      </FormField>
      <button type="submit">Submit</button>
    </form>
  );
}

describe('FormField', () => {
  it('wires label, required suffix, aria-describedby, aria-invalid, and aria-required in valid state with helpText', async () => {
    const { container } = render(
      <TestHarness required helpText="We will send your receipt here" />
    );

    const input = screen.getByLabelText(/Email Address \(required\)/i);
    expect(input).toHaveAttribute('id', 'email');
    expect(input).toHaveAttribute('aria-describedby', 'email-help');
    expect(input).toHaveAttribute('aria-invalid', 'false');
    expect(input).toHaveAttribute('aria-required', 'true');

    expect(await axe(container)).toHaveNoViolations();
  });

  it('shows (optional) suffix and omits aria-describedby when helpText and error are absent', () => {
    render(<TestHarness required={false} />);

    const input = screen.getByLabelText(/Email Address \(optional\)/i);
    expect(input).not.toHaveAttribute('aria-describedby');
    expect(input).not.toHaveAttribute('aria-required');
    expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  it('toggles aria-invalid to true and appends error id to aria-describedby on validation error', async () => {
    render(<TestHarness required helpText="We will send your receipt here" />);

    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

    const errorEl = await screen.findByText('Email address is required');
    expect(errorEl).toHaveAttribute('id', 'email-error');

    const input = screen.getByLabelText(/Email Address \(required\)/i);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'email-help email-error');
  });

  it('supports disabled state cleanly', async () => {
    const { container } = render(<TestHarness disabled />);
    const input = screen.getByLabelText(/Email Address/i);
    expect(input).toBeDisabled();
    expect(await axe(container)).toHaveNoViolations();
  });
});

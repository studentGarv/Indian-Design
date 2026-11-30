import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Checkbox } from './checkbox';

describe('Checkbox', () => {
  it('is unchecked by default (never pre-checked for consent) and has no axe violations', async () => {
    const { container } = render(
      <Checkbox
        label="I agree to receive service updates via SMS"
        description="You can opt out anytime from account settings."
      />
    );
    const checkbox = screen.getByRole('checkbox', {
      name: 'I agree to receive service updates via SMS',
    });
    expect(checkbox).not.toBeChecked();
    expect(checkbox).toHaveAttribute('aria-checked', 'false');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('supports indeterminate state and has no axe violations', async () => {
    const { container } = render(
      <Checkbox label="Select all documents" indeterminate />
    );
    const checkbox = screen.getByRole('checkbox', {
      name: 'Select all documents',
    });
    expect(checkbox).toHaveAttribute('aria-checked', 'mixed');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('renders error state with accessible alert and has no axe violations', async () => {
    const { container } = render(
      <Checkbox
        label="Accept terms and conditions"
        error="You must accept the terms to proceed."
      />
    );
    const checkbox = screen.getByRole('checkbox', {
      name: 'Accept terms and conditions',
    });
    expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent(
      'You must accept the terms to proceed.'
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('toggles checked state on click', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Checkbox
        label="Confirm identity"
        onCheckedChange={onCheckedChange}
      />
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Confirm identity' });
    await user.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(checkbox).toHaveAttribute('aria-checked', 'true');
  });
});

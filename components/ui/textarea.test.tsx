import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Textarea } from './textarea';

describe('Textarea', () => {
  it('renders with label association, help text, and has no axe violations', async () => {
    const { container } = render(
      <Textarea
        label="Grievance description"
        helpText="Include dates and reference numbers if available."
        showCharCount
        maxLength={500}
      />
    );

    const textarea = screen.getByLabelText('Grievance description');
    expect(textarea).toHaveAttribute('aria-describedby');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('updates character count on every keystroke', async () => {
    const user = userEvent.setup();
    render(
      <Textarea
        label="Feedback"
        showCharCount
        maxLength={200}
      />
    );

    expect(screen.getByText('0 / 200')).toBeInTheDocument();
    const textarea = screen.getByLabelText('Feedback');
    await user.type(textarea, 'Good service');
    expect(screen.getByText('12 / 200')).toBeInTheDocument();
  });

  it('renders error state with alert role and has no axe violations', async () => {
    const { container } = render(
      <Textarea
        label="Remarks"
        error="Remarks must be at least 10 characters."
      />
    );
    const textarea = screen.getByLabelText('Remarks');
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Remarks must be at least 10 characters.'
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('supports autoResize prop without errors', async () => {
    const user = userEvent.setup();
    render(
      <Textarea
        aria-label="Auto resizing notes"
        autoResize
        maxRows={6}
      />
    );
    const textarea = screen.getByLabelText('Auto resizing notes');
    await user.type(textarea, 'Line 1\nLine 2\nLine 3');
    expect(textarea).toHaveValue('Line 1\nLine 2\nLine 3');
  });
});

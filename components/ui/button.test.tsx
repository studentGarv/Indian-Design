import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Plus } from 'lucide-react';
import { Button } from './button';

describe('Button', () => {
  const variants = ['primary', 'secondary', 'tertiary', 'destructive'] as const;
  const sizes = ['sm', 'md', 'lg'] as const;

  it.each(
    variants.flatMap((variant) => sizes.map((size) => ({ variant, size })))
  )(
    'has no axe violations for variant=$variant and size=$size',
    async ({ variant, size }) => {
      const { container } = render(
        <Button variant={variant} size={size}>
          Review application
        </Button>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    }
  );

  it.each(sizes)(
    'has no axe violations for variant=icon and size=%s',
    async (size) => {
      const { container } = render(
        <Button variant="icon" size={size} aria-label="Add item">
          <Plus aria-hidden="true" />
        </Button>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    }
  );

  it('enforces >=44px touch target token classes for md and lg sizes', () => {
    const { rerender } = render(<Button size="md">Confirm payment</Button>);
    expect(screen.getByRole('button', { name: 'Confirm payment' })).toHaveClass(
      'min-h-control-md'
    );

    rerender(<Button size="lg">Confirm payment</Button>);
    expect(screen.getByRole('button', { name: 'Confirm payment' })).toHaveClass(
      'min-h-control-lg'
    );

    rerender(
      <Button variant="icon" size="md" aria-label="Add item">
        <Plus aria-hidden="true" />
      </Button>
    );
    const iconBtn = screen.getByRole('button', { name: 'Add item' });
    expect(iconBtn).toHaveClass('min-h-control-md', 'min-w-target');
  });

  it('contains zero raw hex values in rendered innerHTML', () => {
    const { container } = render(
      <div>
        <Button variant="primary">Review application</Button>
        <Button variant="secondary">Save draft</Button>
        <Button variant="tertiary">Cancel request</Button>
        <Button variant="destructive">Delete record</Button>
        <Button variant="icon" aria-label="Add item">
          <Plus aria-hidden="true" />
        </Button>
      </div>
    );
    expect(container.innerHTML).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });

  it('handles loading state with aria-busy and loadingText announcement', () => {
    render(
      <Button loading loadingText="Submitting your application">
        Confirm payment
      </Button>
    );
    const button = screen.getByRole('button', { name: /Confirm payment/i });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Submitting your application'
    );
  });

  it('renders disabled state with adjacent disabledReason linked via aria-describedby', () => {
    render(
      <Button disabled disabledReason="Complete required fields first">
        Confirm payment
      </Button>
    );
    const button = screen.getByRole('button', { name: 'Confirm payment' });
    expect(button).toBeDisabled();
    expect(button).toHaveAccessibleDescription('Complete required fields first');
  });

  it('supports polymorphic rendering via asChild', () => {
    render(
      <Button asChild variant="secondary">
        <a href="/applications">Review application</a>
      </Button>
    );
    const link = screen.getByRole('link', { name: 'Review application' });
    expect(link).toHaveAttribute('href', '/applications');
    expect(link).toHaveClass('min-h-control-md');
  });

  it('fires onClick when enabled and not when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(
      <Button onClick={onClick}>Review application</Button>
    );
    await user.click(screen.getByRole('button', { name: 'Review application' }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button disabled onClick={onClick}>
        Review application
      </Button>
    );
    await user.click(screen.getByRole('button', { name: 'Review application' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

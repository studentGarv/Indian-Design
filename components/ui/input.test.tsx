import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Search as SearchIcon } from 'lucide-react';
import { Input, type SupportedInputType } from './input';

describe('Input', () => {
  const types: SupportedInputType[] = [
    'text',
    'email',
    'password',
    'tel',
    'number',
    'date',
    'search',
  ];

  it.each(types)('has no axe violations for type=%s', async (type) => {
    const { container } = render(
      <div>
        <label htmlFor={`input-${type}`}>Field label</label>
        <Input id={`input-${type}`} type={type} />
      </div>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('sets appropriate default inputMode per type', () => {
    const { rerender } = render(<Input aria-label="Phone" type="tel" />);
    expect(screen.getByLabelText('Phone')).toHaveAttribute('inputmode', 'tel');

    rerender(<Input aria-label="Amount" type="number" />);
    expect(screen.getByLabelText('Amount')).toHaveAttribute(
      'inputmode',
      'numeric'
    );

    rerender(<Input aria-label="Email" type="email" />);
    expect(screen.getByLabelText('Email')).toHaveAttribute(
      'inputmode',
      'email'
    );

    rerender(<Input aria-label="Search" type="search" />);
    expect(screen.getByLabelText('Search')).toHaveAttribute(
      'inputmode',
      'search'
    );
  });

  it('toggles password visibility with accessible button', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Password" type="password" />);
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('type', 'password');

    const toggle = screen.getByRole('button', { name: 'Show password' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggle);
    expect(input).toHaveAttribute('type', 'text');
    expect(
      screen.getByRole('button', { name: 'Hide password' })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders prefix and suffix slots and allows paste + autoComplete', async () => {
    const user = userEvent.setup();
    render(
      <Input
        aria-label="Search services"
        type="text"
        autoComplete="off"
        prefix={<SearchIcon data-testid="prefix-icon" aria-hidden="true" />}
        suffix={<span data-testid="suffix-text">INR</span>}
      />
    );
    expect(screen.getByTestId('prefix-icon')).toBeInTheDocument();
    expect(screen.getByTestId('suffix-text')).toBeInTheDocument();

    const input = screen.getByLabelText('Search services');
    expect(input).toHaveAttribute('autocomplete', 'off');
    await user.click(input);
    await user.paste('123456');
    expect(input).toHaveValue('123456');
  });

  it('contains zero raw hex values in rendered innerHTML', () => {
    const { container } = render(
      <Input aria-label="Name" type="text" aria-invalid="true" />
    );
    expect(container.innerHTML).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });
});

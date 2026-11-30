import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { RadioGroup, RadioGroupItem } from './radio-group';

describe('RadioGroup', () => {
  it('renders inside fieldset/legend and has no axe violations', async () => {
    const { container } = render(
      <RadioGroup legend="Preferred verification method" defaultValue="aadhaar">
        <RadioGroupItem
          value="aadhaar"
          label="Aadhaar OTP"
          description="Instant verification via registered mobile number."
        />
        <RadioGroupItem
          value="pan"
          label="PAN Card"
          description="Upload scanned copy for manual verification."
        />
      </RadioGroup>
    );

    expect(container.querySelector('fieldset')).toBeInTheDocument();
    expect(container.querySelector('legend')).toHaveTextContent(
      'Preferred verification method'
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('renders group-level error state and has no axe violations', async () => {
    const { container } = render(
      <RadioGroup
        legend="Select delivery speed"
        error="Please choose a delivery option."
      >
        <RadioGroupItem value="standard" label="Standard Post" />
        <RadioGroupItem value="express" label="Speed Post" />
      </RadioGroup>
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please choose a delivery option.'
    );
    expect(screen.getByRole('radiogroup')).toHaveAttribute(
      'aria-invalid',
      'true'
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('supports keyboard arrow navigation and selection', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup
        legend="Select payment mode"
        defaultValue="upi"
        onValueChange={onValueChange}
      >
        <RadioGroupItem value="upi" label="UPI" />
        <RadioGroupItem value="netbanking" label="NetBanking" />
        <RadioGroupItem value="card" label="Debit Card" />
      </RadioGroup>
    );

    await user.tab();
    const upiRadio = screen.getByRole('radio', { name: 'UPI' });
    expect(upiRadio).toHaveFocus();
    await user.keyboard('{ArrowDown}');

    const netbankingRadio = screen.getByRole('radio', { name: 'NetBanking' });
    expect(netbankingRadio).toHaveFocus();
    await user.keyboard(' ');
    expect(onValueChange).toHaveBeenCalledWith('netbanking');
  });
});

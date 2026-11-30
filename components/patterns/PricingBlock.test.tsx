import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { PricingBlock, type PricingData } from './PricingBlock';

const validPricing: PricingData = {
  label: 'Application Processing Fee',
  amount: 500,
  currency: 'INR',
  taxNote: 'Inclusive of 18% GST. No hidden charges.',
  termsUrl: '/trust#fees',
  eligibility: ['Indian citizens aged 18 and above'],
  feeBreakdown: [
    { label: 'Base fee', amount: 423.73 },
    { label: 'GST (18%)', amount: 76.27 },
  ],
};

describe('PricingBlock', () => {
  it('renders null when data is null or undefined', () => {
    const { container: c1 } = render(<PricingBlock data={null} />);
    expect(c1.firstChild).toBeNull();

    const { container: c2 } = render(<PricingBlock data={undefined} />);
    expect(c2.firstChild).toBeNull();
  });

  it('renders null when taxNote is missing, empty, or null', () => {
    const missingTax = { ...validPricing, taxNote: undefined } as unknown as PricingData;
    const { container: c1 } = render(<PricingBlock data={missingTax} />);
    expect(c1.firstChild).toBeNull();

    const emptyTax: PricingData = { ...validPricing, taxNote: '   ' };
    const { container: c2 } = render(<PricingBlock data={emptyTax} />);
    expect(c2.firstChild).toBeNull();
  });

  it('renders null when termsUrl is missing, empty, or null', () => {
    const missingTerms = { ...validPricing, termsUrl: undefined } as unknown as PricingData;
    const { container: c1 } = render(<PricingBlock data={missingTerms} />);
    expect(c1.firstChild).toBeNull();

    const emptyTerms: PricingData = { ...validPricing, termsUrl: '' };
    const { container: c2 } = render(<PricingBlock data={emptyTerms} />);
    expect(c2.firstChild).toBeNull();
  });

  it('renders null when neither taxNote nor termsUrl is provided', () => {
    const neither = { amount: 500, currency: 'INR' } as unknown as PricingData;
    const { container } = render(<PricingBlock data={neither} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders locale-formatted currency, taxNote, and terms link when valid', () => {
    render(<PricingBlock data={validPricing} locale="en-IN" />);
    expect(screen.getByText(/₹500\.00/)).toBeInTheDocument();
    expect(screen.getByText('Inclusive of 18% GST. No hidden charges.')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /View full fees, terms, and conditions/i })
    ).toHaveAttribute('href', '/trust#fees');
  });

  it('has zero axe-core violations when rendered with valid data', async () => {
    const { container } = render(<PricingBlock data={validPricing} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

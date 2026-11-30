import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { TrustIndicator, type TrustIndicatorData } from './TrustIndicator';

const validData: TrustIndicatorData = {
  operatorName: 'National Citizen Portal',
  affiliation: 'Ministry of Electronics & IT',
  logo: {
    src: '/images/seal.png',
    alt: 'National Citizen Portal official seal',
  },
  verification: {
    url: 'https://registry.gov.in/verify/ncp',
    lastReviewed: '2026-01-15',
    authority: 'NIC',
    licenseNumber: 'REG-2026-001',
  },
  regulatoryInfo: 'Operated under Digital India Guidelines 2025.',
  contactChannels: [
    { type: 'phone', value: '1800-11-0001', availability: 'Mon-Sat 9am-6pm' },
    { type: 'email', value: 'support@portal.gov.in' },
  ],
};

describe('TrustIndicator', () => {
  it('renders null (zero DOM output) when data is null or undefined', () => {
    const { container: nullContainer } = render(<TrustIndicator data={null} />);
    expect(nullContainer.firstChild).toBeNull();

    const { container: undefContainer } = render(<TrustIndicator data={undefined} />);
    expect(undefContainer.firstChild).toBeNull();
  });

  it('renders null when verification.url is missing or empty', () => {
    const missingUrl = {
      ...validData,
      verification: { lastReviewed: '2026-01-15' },
    } as unknown as TrustIndicatorData;
    const { container } = render(<TrustIndicator data={missingUrl} />);
    expect(container.firstChild).toBeNull();

    const emptyUrl: TrustIndicatorData = {
      ...validData,
      verification: { ...validData.verification, url: '' },
    };
    const { container: emptyContainer } = render(<TrustIndicator data={emptyUrl} />);
    expect(emptyContainer.firstChild).toBeNull();
  });

  it('renders null when verification.lastReviewed is missing or empty', () => {
    const missingDate = {
      ...validData,
      verification: { url: 'https://registry.gov.in/verify/ncp' },
    } as unknown as TrustIndicatorData;
    const { container } = render(<TrustIndicator data={missingDate} />);
    expect(container.firstChild).toBeNull();

    const emptyDate: TrustIndicatorData = {
      ...validData,
      verification: { ...validData.verification, lastReviewed: '' },
    };
    const { container: emptyContainer } = render(<TrustIndicator data={emptyDate} />);
    expect(emptyContainer.firstChild).toBeNull();
  });

  it('renders null when neither verification.url nor verification.lastReviewed is present', () => {
    const neither = {
      operatorName: 'National Citizen Portal',
      verification: {},
    } as unknown as TrustIndicatorData;
    const { container } = render(<TrustIndicator data={neither} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders operator details, verification link, and lastReviewed when valid', () => {
    render(<TrustIndicator data={validData} />);
    expect(screen.getByText('National Citizen Portal')).toBeInTheDocument();
    expect(screen.getByText('Ministry of Electronics & IT')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Verified by NIC/i })).toHaveAttribute(
      'href',
      'https://registry.gov.in/verify/ncp'
    );
    expect(screen.getByText(/Last reviewed/i)).toBeInTheDocument();
  });

  it('has zero axe-core violations in default and compact variants', async () => {
    const { container: defaultContainer } = render(<TrustIndicator data={validData} />);
    expect(await axe(defaultContainer)).toHaveNoViolations();

    const { container: compactContainer } = render(
      <TrustIndicator data={validData} compact />
    );
    expect(await axe(compactContainer)).toHaveNoViolations();
  });
});

import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'jest-axe';
import {
  HelpContactModule,
  EmptyState,
  ErrorState,
  LoadingState,
  Breadcrumbs,
  Search,
  Pagination,
  Card,
  ContentSection,
  FAQAccordion,
  StatusBadge,
  Alert,
  ContentAvailability,
  Filters,
  filtersReducer,
} from './index';

describe('Stage 6 Pattern Components', () => {
  it('HelpContactModule renders layered channels with human escalation and consent', async () => {
    const onConsent = vi.fn();
    const { container } = render(
      <HelpContactModule
        helpArticles={{ href: '/help' }}
        chat={{
          onStartChat: vi.fn(),
          hours: '9 AM - 6 PM',
          waitTime: '2 mins',
          humanEscalation: { label: 'Talk to a support agent', href: '/help/agent' },
        }}
        phone={{ number: '1800-11-0001', hours: 'Mon-Sat 9 AM - 6 PM' }}
        email={{ address: 'help@example.in', responseTime: 'Within 24 hours' }}
        contextConsent
        contextSummary="Application #123"
        onConsentChange={onConsent}
      />
    );

    expect(screen.getByText('Self-service help articles')).toBeInTheDocument();
    expect(screen.getByText('Talk to a support agent')).toBeInTheDocument();
    expect(screen.getByText('1800-11-0001')).toBeInTheDocument();
    expect(screen.getByText('help@example.in')).toBeInTheDocument();

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(onConsent).toHaveBeenCalledWith(true);

    expect(await axe(container)).toHaveNoViolations();
  });

  it('EmptyState and ErrorState render specific recovery actions with zero axe violations', async () => {
    const { container: emptyContainer } = render(
      <EmptyState
        title="No applications yet"
        description="Start a new application to track it here."
        action={{ label: 'Start application', href: '/tasks/new' }}
      />
    );
    expect(screen.getByText('No applications yet')).toBeInTheDocument();
    expect(await axe(emptyContainer)).toHaveNoViolations();

    const { container: errorContainer } = render(
      <ErrorState
        title="Could not save your address"
        description="The address service timed out. Your details are still on this page."
        recoveryAction={{ label: 'Try saving again', onClick: vi.fn() }}
        referenceNumber="ERR-9042"
      />
    );
    expect(screen.getByText('Could not save your address')).toBeInTheDocument();
    expect(screen.getByText('ERR-9042')).toBeInTheDocument();
    expect(await axe(errorContainer)).toHaveNoViolations();
  });

  it('LoadingState announces via LiveRegion and switches to fallback after timeoutMs', async () => {
    vi.useFakeTimers();
    render(
      <LoadingState
        variant="spinner"
        label="Loading records…"
        timeoutMs={3000}
        fallback={<p>Taking longer than usual</p>}
      />
    );

    expect(screen.getAllByText('Loading records…').length).toBeGreaterThan(0);

    act(() => {
      vi.advanceTimersByTime(3100);
    });

    expect(screen.getByText('Taking longer than usual')).toBeInTheDocument();
    vi.useRealTimers();
  });

  it('Breadcrumbs renders semantic nav with exactly one aria-current="page"', async () => {
    const { container } = render(
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Tasks', href: '/tasks' },
          { label: 'Apply for Certificate' },
        ]}
      />
    );

    const currentItems = container.querySelectorAll('[aria-current="page"]');
    expect(currentItems).toHaveLength(1);
    expect(currentItems[0]).toHaveTextContent('Apply for Certificate');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('Search supports multilingual input, excludes account records in public scope, and announces results', async () => {
    const onSearch = vi.fn();
    const { container } = render(
      <Search
        scope="public"
        hasSearched
        results={[
          { id: '1', title: 'Public Service', type: 'task', href: '/tasks/1' },
          {
            id: '2',
            title: 'Private Account Record',
            type: 'account',
            href: '/account/1',
            scope: 'account',
          },
        ]}
        onSearch={onSearch}
        voiceEnabled
      />
    );

    expect(screen.getByText(/1 result for/i)).toBeInTheDocument();
    expect(screen.queryByText('Private Account Record')).not.toBeInTheDocument();

    const input = screen.getByRole('combobox');
    fireEvent.change(input, { target: { value: 'आधार update' } });
    fireEvent.submit(input.closest('form')!);
    expect(onSearch).toHaveBeenCalledWith('आधार update');

    expect(await axe(container)).toHaveNoViolations();
  });

  it('Pagination renders accessible page labels and single aria-current="page"', async () => {
    const onPageChange = vi.fn();
    const { container } = render(
      <Pagination currentPage={2} totalPages={4} onPageChange={onPageChange} />
    );

    const current = screen.getByRole('button', { name: 'Page 2' });
    expect(current).toHaveAttribute('aria-current', 'page');

    fireEvent.click(screen.getByRole('button', { name: 'Page 3' }));
    expect(onPageChange).toHaveBeenCalledWith(3);

    expect(await axe(container)).toHaveNoViolations();
  });

  it('Card renders all 5 variants with zero axe violations', async () => {
    const { container } = render(
      <div>
        <Card variant="content" title="Guide" description="Read guide" href="/guide" />
        <Card
          variant="task"
          title="Apply"
          description="Start task"
          actionLabel="Start"
          href="/apply"
        />
        <Card
          variant="record"
          title="Receipt #1"
          status="success"
          statusLabel="Approved"
          href="/r/1"
        />
        <Card variant="status" title="Server Status" status="warning" statusLabel="Degraded" />
        <Card
          variant="pricing"
          title="Standard Fee"
          pricing={{
            amount: 100,
            currency: 'INR',
            taxNote: 'Tax included',
            termsUrl: '/terms',
          }}
        />
      </div>
    );

    expect(screen.getByText('Approved')).toBeInTheDocument();
    expect(screen.getByText('Degraded')).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('ContentSection, FAQAccordion, StatusBadge, Alert, and ContentAvailability pass axe', async () => {
    const { container } = render(
      <div>
        <ContentAvailability requestedLanguage="Tamil" fallbackLanguage="English" />
        <Alert variant="warning" title="Scheduled maintenance">
          Service will pause at midnight.
        </Alert>
        <StatusBadge variant="pending" label="In review" />
        <ContentSection title="Details" eyebrow="Overview">
          <p>Section body</p>
        </ContentSection>
        <FAQAccordion
          items={[{ id: 'q1', question: 'How long does it take?', answer: '3 working days.' }]}
        />
      </div>
    );

    expect(
      screen.getByText('This information is not yet available in Tamil. Showing English.')
    ).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('Filters reducer and component sync state and clear all cleanly', async () => {
    const reduced = filtersReducer({}, { type: 'TOGGLE', groupId: 'category', value: 'tax' });
    expect(reduced).toEqual({ category: ['tax'] });
    expect(filtersReducer(reduced, { type: 'CLEAR_ALL' })).toEqual({});

    const onChange = vi.fn();
    const { container } = render(
      <Filters
        groups={[
          {
            id: 'category',
            label: 'Category',
            options: [
              { value: 'tax', label: 'Tax', count: 3 },
              { value: 'id', label: 'Identity', count: 5 },
            ],
          },
        ]}
        onChange={onChange}
      />
    );

    const checkboxes = screen.getAllByRole('checkbox', { hidden: true });
    fireEvent.click(checkboxes[0]!);
    expect(onChange).toHaveBeenCalled();

    expect(await axe(container)).toHaveNoViolations();
  });
});

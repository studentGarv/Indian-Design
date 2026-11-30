import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Tabs, TabsList, TabsTrigger, TabsContent, type TabItem } from './tabs';

describe('Tabs', () => {
  it('renders compound tabs with proper ARIA roles and has no axe violations', async () => {
    const { container } = render(
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview details</TabsContent>
        <TabsContent value="documents">Document checklist</TabsContent>
        <TabsContent value="fees">Fee schedule</TabsContent>
      </Tabs>
    );

    expect(screen.getByRole('tablist')).toBeInTheDocument();
    const overviewTab = screen.getByRole('tab', { name: 'Overview' });
    expect(overviewTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Overview details');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('supports ArrowRight/ArrowLeft keyboard navigation between tabs', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Tabs defaultValue="overview" onValueChange={onValueChange}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview details</TabsContent>
        <TabsContent value="documents">Document checklist</TabsContent>
      </Tabs>
    );

    const overviewTab = screen.getByRole('tab', { name: 'Overview' });
    overviewTab.focus();
    await user.keyboard('{ArrowRight}');

    const docsTab = screen.getByRole('tab', { name: 'Documents' });
    expect(docsTab).toHaveFocus();
  });

  it('renders Select fallback when items.length > 6 and mobileSelectLabel is provided, with no axe violations', async () => {
    const items: TabItem[] = Array.from({ length: 7 }, (_, i) => ({
      value: `tab-${i + 1}`,
      label: `Category ${i + 1}`,
      content: `Content for category ${i + 1}`,
    }));

    const { container } = render(
      <Tabs items={items} mobileSelectLabel="Choose category" />
    );

    const selectFallback = screen.getByLabelText('Choose category');
    expect(selectFallback.tagName).toBe('SELECT');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

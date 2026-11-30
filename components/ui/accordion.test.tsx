import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './accordion';

describe('Accordion', () => {
  it('renders triggers inside heading elements (default h3) and has no axe violations', async () => {
    const { container } = render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>What documents are required?</AccordionTrigger>
          <AccordionContent>
            You need Aadhaar card and address proof.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>How long does verification take?</AccordionTrigger>
          <AccordionContent>
            Verification completes within 3 working days.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings).toHaveLength(2);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('supports configurable headingLevel prop (h2-h6)', () => {
    render(
      <Accordion type="single" headingLevel="h2">
        <AccordionItem value="item-1">
          <AccordionTrigger>Eligibility criteria</AccordionTrigger>
          <AccordionContent>Open to all residents.</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('toggles panel with Enter/Space, navigates with ArrowDown, and closes on Escape in single mode', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>First question</AccordionTrigger>
          <AccordionContent>First answer</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Second question</AccordionTrigger>
          <AccordionContent>Second answer</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const firstTrigger = screen.getByRole('button', { name: 'First question' });
    firstTrigger.focus();

    await user.keyboard('{Enter}');
    expect(firstTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('First answer')).toBeVisible();

    await user.keyboard('{Escape}');
    expect(firstTrigger).toHaveAttribute('aria-expanded', 'false');

    await user.keyboard('{ArrowDown}');
    const secondTrigger = screen.getByRole('button', {
      name: 'Second question',
    });
    expect(secondTrigger).toHaveFocus();
  });

  it('supports type="multiple" with multiple panels open simultaneously', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="multiple">
        <AccordionItem value="a">
          <AccordionTrigger>Section A</AccordionTrigger>
          <AccordionContent>Content A</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Section B</AccordionTrigger>
          <AccordionContent>Content B</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const triggerA = screen.getByRole('button', { name: 'Section A' });
    const triggerB = screen.getByRole('button', { name: 'Section B' });

    await user.click(triggerA);
    await user.click(triggerB);

    expect(triggerA).toHaveAttribute('aria-expanded', 'true');
    expect(triggerB).toHaveAttribute('aria-expanded', 'true');
  });
});

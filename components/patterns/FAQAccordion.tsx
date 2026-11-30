'use client';

import React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface FAQItem {
  id: string;
  question: string;
  answer: React.ReactNode;
}

export interface FAQAccordionProps {
  items: FAQItem[];
  headingLevel?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

/**
 * FAQAccordion wraps Radix Accordion with the accessible heading-button pattern.
 */
export function FAQAccordion({
  items,
  headingLevel = 'h3',
  allowMultiple = false,
  defaultOpenIds,
  className,
}: FAQAccordionProps): React.ReactElement {
  const Heading = headingLevel;

  const content = items.map((item) => (
    <AccordionPrimitive.Item
      key={item.id}
      value={item.id}
      className="border-b border-border-default last:border-b-0"
    >
      <AccordionPrimitive.Header asChild>
        <Heading className="m-0">
          <AccordionPrimitive.Trigger
            className={cn(
              'group flex min-h-target w-full items-center justify-between gap-4 py-4 text-start text-base font-semibold text-content-primary transition-colors hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus'
            )}
          >
            <span>{item.question}</span>
            <ChevronDown
              className="h-icon-md w-icon-md shrink-0 text-content-secondary transition-transform duration-fast group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </AccordionPrimitive.Trigger>
        </Heading>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className="overflow-hidden pb-4 text-sm text-content-secondary data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        {item.answer}
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  ));

  if (allowMultiple) {
    return (
      <AccordionPrimitive.Root
        type="multiple"
        defaultValue={defaultOpenIds}
        className={cn(
          'rounded-lg border border-border-default bg-bg-surface px-4 sm:px-6',
          className
        )}
      >
        {content}
      </AccordionPrimitive.Root>
    );
  }

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultOpenIds?.[0]}
      className={cn(
        'rounded-lg border border-border-default bg-bg-surface px-4 sm:px-6',
        className
      )}
    >
      {content}
    </AccordionPrimitive.Root>
  );
}

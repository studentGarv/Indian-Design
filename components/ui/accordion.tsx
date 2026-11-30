'use client';

import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type AccordionHeadingLevel = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

const AccordionHeadingContext =
  React.createContext<AccordionHeadingLevel>('h3');

export type AccordionProps = (
  | React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>
) & {
  /**
   * Heading level for all AccordionTrigger elements inside this Accordion.
   * Defaults to 'h3' to maintain document heading hierarchy.
   */
  headingLevel?: AccordionHeadingLevel;
};

export const Accordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(({ headingLevel = 'h3', className, onKeyDown, ...props }, ref) => {
  const isSingle = props.type === 'single';
  const isControlled = props.value !== undefined;
  const [internalSingleValue, setInternalSingleValue] = React.useState<string>(
    isSingle && typeof props.defaultValue === 'string'
      ? props.defaultValue
      : ''
  );

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (event) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    if (event.key === 'Escape' && isSingle) {
      if (isControlled) {
        (props as { onValueChange?: (val: string) => void }).onValueChange?.(
          ''
        );
      } else {
        setInternalSingleValue('');
      }
    }
  };

  if (isSingle) {
    const singleProps = props as React.ComponentPropsWithoutRef<
      typeof AccordionPrimitive.Root
    > & {
      type: 'single';
      value?: string;
      defaultValue?: string;
      onValueChange?: (value: string) => void;
    };

    return (
      <AccordionHeadingContext.Provider value={headingLevel}>
        <AccordionPrimitive.Root
          ref={ref}
          {...singleProps}
          value={isControlled ? singleProps.value : internalSingleValue}
          onValueChange={(next: string) => {
            if (!isControlled) {
              setInternalSingleValue(next);
            }
            singleProps.onValueChange?.(next);
          }}
          onKeyDown={handleKeyDown}
          className={cn('w-full divide-y divide-border-default', className)}
        />
      </AccordionHeadingContext.Provider>
    );
  }

  return (
    <AccordionHeadingContext.Provider value={headingLevel}>
      <AccordionPrimitive.Root
        ref={ref}
        {...props}
        onKeyDown={handleKeyDown}
        className={cn('w-full divide-y divide-border-default', className)}
      />
    </AccordionHeadingContext.Provider>
  );
});

Accordion.displayName = 'Accordion';

export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn('border-border-default', className)}
    {...props}
  />
));

AccordionItem.displayName = 'AccordionItem';

export interface AccordionTriggerProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  headingLevel?: AccordionHeadingLevel;
}

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, headingLevel, ...props }, ref) => {
  const contextHeadingLevel = React.useContext(AccordionHeadingContext);
  const HeadingTag = headingLevel ?? contextHeadingLevel;

  return (
    <AccordionPrimitive.Header asChild>
      <HeadingTag className="m-0 flex">
        <AccordionPrimitive.Trigger
          ref={ref}
          className={cn(
            'flex flex-1 min-h-target items-center justify-between gap-4 py-3 px-1',
            'text-left text-base font-semibold text-content-primary',
            'transition-colors duration-standard ease-standard',
            'hover:text-link',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
            '[&[data-state=open]>svg]:rotate-180',
            className
          )}
          {...props}
        >
          <span>{children}</span>
          <ChevronDown
            className="h-icon-md w-icon-md shrink-0 text-content-secondary transition-transform duration-standard ease-standard"
            aria-hidden="true"
          />
        </AccordionPrimitive.Trigger>
      </HeadingTag>
    </AccordionPrimitive.Header>
  );
});

AccordionTrigger.displayName = 'AccordionTrigger';

export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(
      'overflow-hidden text-sm text-content-secondary',
      'data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
      className
    )}
    {...props}
  >
    <div className="pb-4 pt-1">{children}</div>
  </AccordionPrimitive.Content>
));

AccordionContent.displayName = 'AccordionContent';

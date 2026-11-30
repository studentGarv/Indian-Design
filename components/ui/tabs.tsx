'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils/cn';
import { Select } from './select';

export interface TabItem {
  value: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> {
  /**
   * Optional declarative items array. When provided with > 6 items and
   * `mobileSelectLabel`, renders a Select fallback below the `md:` breakpoint.
   */
  items?: TabItem[];
  /**
   * Accessible label for the mobile Select fallback when items.length > 6.
   */
  mobileSelectLabel?: string;
}

export const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  TabsProps
>(
  (
    {
      className,
      items,
      mobileSelectLabel,
      value,
      defaultValue,
      onValueChange,
      children,
      ...props
    },
    ref
  ) => {
    const initialValue =
      defaultValue ?? (items && items.length > 0 ? items[0].value : undefined);
    const [internalValue, setInternalValue] = React.useState<string | undefined>(
      initialValue
    );

    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleValueChange = (next: string) => {
      if (!isControlled) {
        setInternalValue(next);
      }
      onValueChange?.(next);
    };

    const showMobileSelect = Boolean(
      items && items.length > 6 && mobileSelectLabel
    );

    return (
      <TabsPrimitive.Root
        ref={ref}
        value={isControlled ? currentValue : internalValue}
        defaultValue={!isControlled ? initialValue : undefined}
        onValueChange={handleValueChange}
        className={cn('w-full', className)}
        {...props}
      >
        {items ? (
          <>
            {showMobileSelect && mobileSelectLabel && (
              <div className="mb-3 md:hidden">
                <Select
                  aria-label={mobileSelectLabel}
                  value={currentValue ?? ''}
                  onValueChange={handleValueChange}
                  options={items.map((item) => ({
                    value: item.value,
                    label: item.label,
                    disabled: item.disabled,
                  }))}
                />
              </div>
            )}
            <TabsList className={showMobileSelect ? 'hidden md:inline-flex' : undefined}>
              {items.map((item) => (
                <TabsTrigger
                  key={item.value}
                  value={item.value}
                  disabled={item.disabled}
                >
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {items.map((item) => (
              <TabsContent key={item.value} value={item.value}>
                {item.content}
              </TabsContent>
            ))}
          </>
        ) : (
          children
        )}
      </TabsPrimitive.Root>
    );
  }
);

Tabs.displayName = 'Tabs';

export const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      'inline-flex items-center gap-1 rounded-md bg-bg-surface-subtle p-1 border border-border-default',
      'overflow-x-auto max-w-full',
      className
    )}
    {...props}
  />
));

TabsList.displayName = 'TabsList';

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      'inline-flex min-h-control-md items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5',
      'text-sm font-medium text-content-secondary',
      'transition-colors duration-standard ease-standard',
      'hover:text-content-primary',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      'data-[state=active]:bg-bg-surface data-[state=active]:text-content-primary data-[state=active]:shadow-1',
      className
    )}
    {...props}
  />
));

TabsTrigger.displayName = 'TabsTrigger';

export const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
      className
    )}
    {...props}
  />
));

TabsContent.displayName = 'TabsContent';

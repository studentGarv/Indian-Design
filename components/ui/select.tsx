'use client';

import * as React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { Command } from 'cmdk';
import { Check, ChevronDown, Search } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  /**
   * Opt-in to searchable Command/Popover variant for longer lists.
   * Defaults to false (native <select> for maximum mobile accessibility).
   */
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  id?: string;
  name?: string;
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false';
}

export const Select = React.forwardRef<
  HTMLSelectElement | HTMLButtonElement,
  SelectProps
>(
  (
    {
      options,
      value,
      defaultValue,
      onValueChange,
      onChange,
      placeholder = 'Select an option',
      disabled = false,
      required = false,
      searchable = false,
      searchPlaceholder = 'Search options...',
      emptyText = 'No matching options found.',
      id,
      name,
      className,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [internalValue, setInternalValue] = React.useState<string>(
      defaultValue ?? ''
    );
    const listboxId = React.useId();

    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleSelectValue = (nextValue: string) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }
      onValueChange?.(nextValue);
    };

    if (!searchable) {
      return (
        <div className={cn('relative w-full', className)}>
          <select
            ref={ref as React.Ref<HTMLSelectElement>}
            id={id}
            name={name}
            value={isControlled ? currentValue : undefined}
            defaultValue={!isControlled ? defaultValue ?? '' : undefined}
            disabled={disabled}
            required={required}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={ariaDescribedBy}
            aria-invalid={ariaInvalid}
            onChange={(event) => {
              const nextValue = event.target.value;
              if (!isControlled) {
                setInternalValue(nextValue);
              }
              onChange?.(event);
              onValueChange?.(nextValue);
            }}
            className={cn(
              'w-full appearance-none min-h-control-md rounded-md border border-border-strong',
              'bg-bg-surface text-content-primary text-base pl-3 pr-10 py-2',
              'transition-colors duration-standard ease-standard',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
              'aria-[invalid=true]:border-error-fg aria-[invalid=true]:ring-error-fg',
              'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-bg-surface-subtle'
            )}
          >
            {placeholder && (
              <option value="" disabled={required}>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-icon-md w-icon-md text-content-secondary"
            aria-hidden="true"
          />
        </div>
      );
    }

    const selectedOption = options.find((opt) => opt.value === currentValue);

    return (
      <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
        {name && (
          <input type="hidden" name={name} value={currentValue} />
        )}
        <PopoverPrimitive.Trigger asChild>
          <button
            ref={ref as React.Ref<HTMLButtonElement>}
            id={id}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-haspopup="listbox"
            aria-required={required || undefined}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={ariaDescribedBy}
            aria-invalid={ariaInvalid}
            disabled={disabled}
            className={cn(
              'flex w-full min-h-control-md items-center justify-between gap-2 rounded-md',
              'border border-border-strong bg-bg-surface px-3 py-2 text-base text-content-primary',
              'transition-colors duration-standard ease-standard',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
              'aria-[invalid=true]:border-error-fg aria-[invalid=true]:ring-error-fg',
              'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-bg-surface-subtle',
              !selectedOption && 'text-content-secondary',
              className
            )}
          >
            <span className="truncate">
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <ChevronDown
              className="h-icon-md w-icon-md shrink-0 text-content-secondary"
              aria-hidden="true"
            />
          </button>
        </PopoverPrimitive.Trigger>
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            align="start"
            sideOffset={4}
            className={cn(
              'z-dropdown w-[var(--radix-popover-trigger-width)] rounded-md',
              'border border-border-default bg-bg-surface p-1 shadow-2',
              'focus-visible:outline-none'
            )}
          >
            <Command className="w-full">
              <div className="flex items-center border-b border-border-default px-2">
                <Search
                  className="mr-2 h-icon-sm w-icon-sm shrink-0 text-content-secondary"
                  aria-hidden="true"
                />
                <Command.Input
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                  className={cn(
                    'flex min-h-control-sm w-full bg-transparent py-2 text-sm text-content-primary',
                    'placeholder:text-content-secondary focus:outline-none'
                  )}
                />
              </div>
              <Command.List
                id={listboxId}
                role="listbox"
                className="max-h-60 overflow-y-auto py-1"
              >
                <Command.Empty className="px-3 py-4 text-center text-sm text-content-secondary">
                  {emptyText}
                </Command.Empty>
                {options.map((option) => {
                  const isSelected = option.value === currentValue;
                  return (
                    <Command.Item
                      key={option.value}
                      value={option.label}
                      disabled={option.disabled}
                      role="option"
                      aria-selected={isSelected}
                      onSelect={() => {
                        handleSelectValue(option.value);
                        setOpen(false);
                      }}
                      className={cn(
                        'relative flex min-h-control-md cursor-pointer select-none items-center justify-between',
                        'rounded-sm px-3 py-2 text-sm text-content-primary outline-none',
                        'data-[selected=true]:bg-bg-surface-subtle',
                        'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50'
                      )}
                    >
                      <span>{option.label}</span>
                      {isSelected && (
                        <Check
                          className="h-icon-sm w-icon-sm text-action-primary"
                          aria-hidden="true"
                        />
                      )}
                    </Command.Item>
                  );
                })}
              </Command.List>
            </Command>
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    );
  }
);

Select.displayName = 'Select';

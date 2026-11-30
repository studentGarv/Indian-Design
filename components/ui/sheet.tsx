'use client';

import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useFocusTrap, useReturnFocus } from '@/lib/accessibility';

export type SheetSide = 'left' | 'right' | 'bottom';

export interface SheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * Side from which the sheet slides in. Defaults to 'right'.
   */
  side?: SheetSide;
  /**
   * Required title for the sheet's accessible name (aria-labelledby).
   */
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /**
   * Optional ref to the trigger element so focus returns on close.
   */
  triggerRef?: React.RefObject<HTMLElement>;
  closeLabel?: string;
  className?: string;
}

const SHEET_SIDE_CLASSES: Record<SheetSide, string> = {
  right: 'inset-y-0 right-0 h-full w-full max-w-sm border-l',
  left: 'inset-y-0 left-0 h-full w-full max-w-sm border-r',
  bottom:
    'inset-x-0 bottom-0 w-full max-h-[85vh] rounded-t-xl border-t pb-[env(safe-area-inset-bottom)]',
};

export function Sheet({
  open,
  defaultOpen = false,
  onOpenChange,
  side = 'right',
  title,
  description,
  children,
  triggerRef,
  closeLabel = 'Close panel',
  className,
}: SheetProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const contentRef = React.useRef<HTMLDivElement>(null);
  const backdropRef = React.useRef<HTMLDivElement>(null);
  const fallbackTriggerRef = React.useRef<HTMLElement | null>(null);
  const titleId = React.useId();
  const descriptionId = React.useId();

  React.useEffect(() => {
    if (isOpen && !triggerRef?.current && document.activeElement instanceof HTMLElement) {
      fallbackTriggerRef.current = document.activeElement;
    }
  }, [isOpen, triggerRef]);

  const resolvedTriggerRef = triggerRef ?? fallbackTriggerRef;

  useFocusTrap(contentRef, isOpen);
  useReturnFocus(resolvedTriggerRef as React.RefObject<HTMLElement>, isOpen);

  const setOpenState = React.useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpenState(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, setOpenState]);

  React.useEffect(() => {
    const backdrop = backdropRef.current;
    if (!isOpen || !backdrop) return;

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target === backdrop) {
        setOpenState(false);
      }
    };

    backdrop.addEventListener('click', handleBackdropClick);
    return () => backdrop.removeEventListener('click', handleBackdropClick);
  }, [isOpen, setOpenState]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-overlay bg-neutral-950/50"
    >
      <div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          'fixed z-drawer flex flex-col gap-4 bg-bg-surface text-content-primary',
          'border-border-default p-6 shadow-3 focus-visible:outline-none',
          SHEET_SIDE_CLASSES[side],
          className
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id={titleId}
              className="text-lg font-semibold text-content-primary"
            >
              {title}
            </h2>
            {description && (
              <p
                id={descriptionId}
                className="text-sm text-content-secondary"
              >
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setOpenState(false)}
            aria-label={closeLabel}
            className={cn(
              'inline-flex min-h-target min-w-target shrink-0 items-center justify-center rounded-md',
              'text-content-secondary hover:bg-bg-surface-subtle hover:text-content-primary',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2'
            )}
          >
            <X className="h-icon-md w-icon-md" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

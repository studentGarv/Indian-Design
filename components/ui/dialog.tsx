'use client';

import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import {
  useFocusTrap,
  useReturnFocus,
  LiveRegion,
} from '@/lib/accessibility';

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * Required title for the dialog's accessible name (aria-labelledby).
   */
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /**
   * Optional ref to the trigger element so focus returns on close.
   */
  triggerRef?: React.RefObject<HTMLElement>;
  /**
   * Callback fired when the user clicks the backdrop outside the dialog.
   * Call event.preventDefault() to prevent closing.
   */
  onInteractOutside?: (event: React.MouseEvent<HTMLDivElement>) => void;
  closeLabel?: string;
  className?: string;
}

export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  children,
  triggerRef,
  onInteractOutside,
  closeLabel = 'Close dialog',
  className,
}: DialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const contentRef = React.useRef<HTMLDivElement>(null);
  const backdropRef = React.useRef<HTMLDivElement>(null);
  const fallbackTriggerRef = React.useRef<HTMLElement | null>(null);
  const titleId = React.useId();
  const descriptionId = React.useId();

  // Capture active element when opening if no explicit triggerRef was passed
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
        let prevented = false;
        const syntheticLike = {
          ...event,
          preventDefault: () => {
            prevented = true;
            event.preventDefault();
          },
          get defaultPrevented() {
            return prevented || event.defaultPrevented;
          },
        } as unknown as React.MouseEvent<HTMLDivElement>;
        onInteractOutside?.(syntheticLike);
        if (!prevented) {
          setOpenState(false);
        }
      }
    };

    backdrop.addEventListener('click', handleBackdropClick);
    return () => backdrop.removeEventListener('click', handleBackdropClick);
  }, [isOpen, onInteractOutside, setOpenState]);

  const announcement = isOpen
    ? `Dialog opened: ${typeof title === 'string' ? title : ''}`.trim()
    : '';

  return (
    <>
      <LiveRegion politeness="polite" className="sr-only">
        {announcement}
      </LiveRegion>
      {isOpen && (
        <div
          ref={backdropRef}
          className="fixed inset-0 z-modal-backdrop flex items-center justify-center bg-neutral-950/50"
        >
          <div
            ref={contentRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            className={cn(
              'relative z-modal flex flex-col gap-4 bg-bg-surface text-content-primary shadow-3',
              'border border-border-default p-6',
              'w-full h-full sm:h-auto sm:max-w-[35rem] sm:rounded-lg',
              'focus-visible:outline-none',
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
      )}
    </>
  );
}

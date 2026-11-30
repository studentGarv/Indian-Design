import { useEffect, useRef, RefObject } from 'react';

/**
 * useReturnFocus
 * 
 * Returns focus to a trigger element when a component closes.
 * Commonly used in Dialog, Sheet, and mobile menu components.
 * 
 * @param triggerRef - React ref to the element that should receive focus on close
 * @param isOpen - Whether the component is currently open
 * 
 * @example
 * ```tsx
 * const buttonRef = useRef<HTMLButtonElement>(null);
 * useReturnFocus(buttonRef, isDialogOpen);
 * ```
 */
export function useReturnFocus(
  triggerRef: RefObject<HTMLElement>,
  isOpen: boolean
): void {
  const previousOpenState = useRef<boolean>(isOpen);

  useEffect(() => {
    // Detect transition from open to closed
    const wasOpen = previousOpenState.current;
    const isNowClosed = !isOpen;

    if (wasOpen && isNowClosed && triggerRef.current) {
      // Return focus to the trigger element
      triggerRef.current.focus();
    }

    // Update the previous state
    previousOpenState.current = isOpen;
  }, [isOpen, triggerRef]);
}

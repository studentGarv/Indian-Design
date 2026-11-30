import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { useRef, useState } from 'react';
import { useReturnFocus } from './useReturnFocus';

// Test component that simulates a dialog with return focus
function TestReturnFocus() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  
  return (
    <div>
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(true)}
        data-testid="trigger"
      >
        Open Dialog
      </button>
      <Dialog triggerRef={triggerRef} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}

function Dialog({
  triggerRef,
  isOpen,
  onClose,
}: {
  triggerRef: React.RefObject<HTMLButtonElement>;
  isOpen: boolean;
  onClose: () => void;
}) {
  useReturnFocus(triggerRef, isOpen);

  if (!isOpen) {
    return null;
  }
  
  return (
    <div data-testid="dialog">
      <h2>Dialog Content</h2>
      <button onClick={onClose} data-testid="close">
        Close
      </button>
    </div>
  );
}

describe('useReturnFocus', () => {
  it('returns focus to trigger element when component closes', async () => {
    render(<TestReturnFocus />);
    
    const triggerButton = screen.getByTestId('trigger') as HTMLButtonElement;
    
    // Click trigger to open dialog
    fireEvent.click(triggerButton);
    
    // Dialog should be open
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    
    // Click close button
    const closeButton = screen.getByTestId('close');
    fireEvent.click(closeButton);
    
    // Focus should return to trigger button
    expect(document.activeElement).toBe(triggerButton);
  });

  it('does not return focus when opening', () => {
    function TestOpening() {
      const [isOpen, setIsOpen] = useState(false);
      const triggerRef = useRef<HTMLButtonElement>(null);
      
      return (
        <div>
          <button ref={triggerRef} data-testid="trigger">
            Trigger
          </button>
          <button
            onClick={() => setIsOpen(true)}
            data-testid="opener"
          >
            Open
          </button>
          {isOpen && <SimpleDialog triggerRef={triggerRef} isOpen={isOpen} />}
        </div>
      );
    }
    
    function SimpleDialog({
      triggerRef,
      isOpen,
    }: {
      triggerRef: React.RefObject<HTMLButtonElement>;
      isOpen: boolean;
    }) {
      useReturnFocus(triggerRef, isOpen);
      return <div data-testid="dialog">Dialog</div>;
    }
    
    render(<TestOpening />);
    
    const openerButton = screen.getByTestId('opener');
    openerButton.focus();
    
    // Focus opener button
    expect(document.activeElement).toBe(openerButton);
    
    // Open dialog
    fireEvent.click(openerButton);
    
    // Focus should not change to trigger on open
    expect(document.activeElement).not.toBe(screen.getByTestId('trigger'));
  });

  it('handles multiple open/close cycles', async () => {
    render(<TestReturnFocus />);
    
    const triggerButton = screen.getByTestId('trigger') as HTMLButtonElement;
    
    // First cycle
    fireEvent.click(triggerButton);
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    
    fireEvent.click(screen.getByTestId('close'));
    expect(document.activeElement).toBe(triggerButton);
    
    // Second cycle
    fireEvent.click(triggerButton);
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    
    fireEvent.click(screen.getByTestId('close'));
    expect(document.activeElement).toBe(triggerButton);
  });

  it('handles case when trigger ref is null', () => {
    function TestNullRef() {
      const [isOpen, setIsOpen] = useState(true);
      const triggerRef = useRef<HTMLButtonElement>(null); // Not attached to any element
      
      return (
        <div>
          <SimpleDialog triggerRef={triggerRef} isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </div>
      );
    }
    
    function SimpleDialog({
      triggerRef,
      isOpen,
      onClose,
    }: {
      triggerRef: React.RefObject<HTMLButtonElement>;
      isOpen: boolean;
      onClose: () => void;
    }) {
      useReturnFocus(triggerRef, isOpen);
      return (
        <div data-testid="dialog">
          <button onClick={onClose} data-testid="close">Close</button>
        </div>
      );
    }
    
    render(<TestNullRef />);
    
    // Should not throw error when trigger ref is null
    const closeButton = screen.getByTestId('close');
    expect(() => fireEvent.click(closeButton)).not.toThrow();
  });

  it('only returns focus on close transition', async () => {
    function TestStableOpen() {
      const [isOpen, setIsOpen] = useState(true);
      const triggerRef = useRef<HTMLButtonElement>(null);
      
      return (
        <div>
          <button ref={triggerRef} data-testid="trigger">Trigger</button>
          <input data-testid="other-input" type="text" />
          {isOpen && (
            <SimpleDialog
              triggerRef={triggerRef}
              isOpen={isOpen}
              onClose={() => setIsOpen(false)}
            />
          )}
        </div>
      );
    }
    
    function SimpleDialog({
      triggerRef,
      isOpen,
      onClose,
    }: {
      triggerRef: React.RefObject<HTMLButtonElement>;
      isOpen: boolean;
      onClose: () => void;
    }) {
      useReturnFocus(triggerRef, isOpen);
      return (
        <div data-testid="dialog">
          <button onClick={onClose} data-testid="close">Close</button>
        </div>
      );
    }
    
    render(<TestStableOpen />);
    
    const otherInput = screen.getByTestId('other-input') as HTMLInputElement;
    otherInput.focus();
    
    // Focus some other element while dialog is open
    expect(document.activeElement).toBe(otherInput);
    
    // Dialog stays open (no transition), focus should not change
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(document.activeElement).toBe(otherInput);
  });
});

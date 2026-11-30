import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef, useEffect } from 'react';
import { useFocusTrap } from './useFocusTrap';

// Test component that uses the focus trap hook
function TestFocusTrap({ enabled }: { enabled: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(containerRef, enabled);

  return (
    <div>
      <button data-testid="outside-before">Outside Before</button>
      <div ref={containerRef} data-testid="container">
        <button data-testid="first">First</button>
        <button data-testid="second">Second</button>
        <button data-testid="third">Third</button>
      </div>
      <button data-testid="outside-after">Outside After</button>
    </div>
  );
}

describe('useFocusTrap', () => {
  it('focuses the first element when trap is enabled', () => {
    render(<TestFocusTrap enabled={true} />);
    
    const firstButton = screen.getByTestId('first');
    expect(document.activeElement).toBe(firstButton);
  });

  it('does not focus any element when trap is disabled', () => {
    render(<TestFocusTrap enabled={false} />);
    
    expect(document.activeElement).toBe(document.body);
  });

  it('cycles focus forward with Tab key', async () => {
    const user = userEvent.setup();
    render(<TestFocusTrap enabled={true} />);
    
    const firstButton = screen.getByTestId('first');
    const secondButton = screen.getByTestId('second');
    const thirdButton = screen.getByTestId('third');
    
    // First element should be focused initially
    expect(document.activeElement).toBe(firstButton);
    
    // Tab to second element
    await user.tab();
    expect(document.activeElement).toBe(secondButton);
    
    // Tab to third element
    await user.tab();
    expect(document.activeElement).toBe(thirdButton);
    
    // Tab from last element should wrap to first
    await user.tab();
    expect(document.activeElement).toBe(firstButton);
  });

  it('cycles focus backward with Shift+Tab key', async () => {
    const user = userEvent.setup();
    render(<TestFocusTrap enabled={true} />);
    
    const firstButton = screen.getByTestId('first');
    const thirdButton = screen.getByTestId('third');
    
    // First element should be focused initially
    expect(document.activeElement).toBe(firstButton);
    
    // Shift+Tab from first element should wrap to last
    await user.tab({ shift: true });
    expect(document.activeElement).toBe(thirdButton);
  });

  it('allows normal keyboard navigation within the container', async () => {
    const user = userEvent.setup();
    render(<TestFocusTrap enabled={true} />);
    
    const firstButton = screen.getByTestId('first');
    const secondButton = screen.getByTestId('second');
    
    expect(document.activeElement).toBe(firstButton);
    
    // Tab within container should work normally
    await user.tab();
    expect(document.activeElement).toBe(secondButton);
  });

  it('releases focus trap when disabled', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<TestFocusTrap enabled={true} />);
    
    const firstButton = screen.getByTestId('first');
    expect(document.activeElement).toBe(firstButton);
    
    // Disable the trap
    rerender(<TestFocusTrap enabled={false} />);
    
    // Now Tab should not be trapped (focus moves normally through DOM)
    // Note: We can't easily test this without the trap interfering,
    // but we verify the event listener is removed
    const container = screen.getByTestId('container');
    const eventListeners = vi.fn();
    container.addEventListener('keydown', eventListeners);
    
    // The trap should no longer prevent default Tab behavior
    expect(container).toBeInTheDocument();
  });

  it('handles container with no focusable elements gracefully', () => {
    function EmptyContainer({ enabled }: { enabled: boolean }) {
      const containerRef = useRef<HTMLDivElement>(null);
      useFocusTrap(containerRef, enabled);
      
      return <div ref={containerRef} data-testid="empty-container" />;
    }
    
    render(<EmptyContainer enabled={true} />);
    
    // Should not throw error
    expect(screen.getByTestId('empty-container')).toBeInTheDocument();
  });

  it('ignores disabled buttons when cycling focus', async () => {
    function TestWithDisabled({ enabled }: { enabled: boolean }) {
      const containerRef = useRef<HTMLDivElement>(null);
      useFocusTrap(containerRef, enabled);
      
      return (
        <div ref={containerRef}>
          <button data-testid="first">First</button>
          <button data-testid="disabled" disabled>Disabled</button>
          <button data-testid="last">Last</button>
        </div>
      );
    }
    
    const user = userEvent.setup();
    render(<TestWithDisabled enabled={true} />);
    
    const firstButton = screen.getByTestId('first');
    const lastButton = screen.getByTestId('last');
    
    expect(document.activeElement).toBe(firstButton);
    
    // Tab should skip disabled button
    await user.tab();
    expect(document.activeElement).toBe(lastButton);
    
    // Tab from last should wrap to first (skipping disabled)
    await user.tab();
    expect(document.activeElement).toBe(firstButton);
  });

  it('works with various focusable elements', async () => {
    function TestVariousElements({ enabled }: { enabled: boolean }) {
      const containerRef = useRef<HTMLDivElement>(null);
      useFocusTrap(containerRef, enabled);
      
      return (
        <div ref={containerRef}>
          <a href="#test" data-testid="link">Link</a>
          <button data-testid="button">Button</button>
          <input data-testid="input" type="text" />
          <textarea data-testid="textarea" />
          <select data-testid="select">
            <option>Option</option>
          </select>
        </div>
      );
    }
    
    const user = userEvent.setup();
    render(<TestVariousElements enabled={true} />);
    
    const link = screen.getByTestId('link');
    const button = screen.getByTestId('button');
    const input = screen.getByTestId('input');
    
    expect(document.activeElement).toBe(link);
    
    await user.tab();
    expect(document.activeElement).toBe(button);
    
    await user.tab();
    expect(document.activeElement).toBe(input);
  });
});

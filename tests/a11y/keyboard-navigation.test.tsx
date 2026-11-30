import React, { useEffect, useRef, useState } from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import {
  SkipToContentLink,
  LiveRegion,
  useFocusTrap,
  useReturnFocus,
} from '@/lib/accessibility';

const originalOffsetParentDescriptor = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'offsetParent'
);

beforeEach(() => {
  Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
    configurable: true,
    get() {
      return document.body;
    },
  });
});

afterEach(() => {
  if (originalOffsetParentDescriptor) {
    Object.defineProperty(HTMLElement.prototype, 'offsetParent', originalOffsetParentDescriptor);
  }
});

function AccessibleModalHarness() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstActionRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(dialogRef, open);
  useReturnFocus(triggerRef, open);

  useEffect(() => {
    if (open) {
      firstActionRef.current?.focus();
    }
  }, [open]);

  return (
    <div>
      <SkipToContentLink />
      <header>
        <nav aria-label="Primary">
          <a href="#tasks">Tasks</a>
          <button ref={triggerRef} type="button" onClick={() => setOpen(true)}>
            Open dialog
          </button>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <h1>Main Content</h1>
        <LiveRegion politeness="polite">3 results found</LiveRegion>

        {open && (
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
          >
            <h2 id="dialog-title">Confirm action</h2>
            <button ref={firstActionRef} type="button">
              First action
            </button>
            <button type="button" onClick={() => setOpen(false)}>
              Close dialog
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

describe('Keyboard Navigation & Accessibility Suite (WCAG 2.2 AA)', () => {
  it('has zero axe-core accessibility violations in default and open dialog states', async () => {
    const user = userEvent.setup();
    const { container } = render(<AccessibleModalHarness />);

    const initialResults = await axe(container);
    expect(initialResults).toHaveNoViolations();

    await user.click(screen.getByRole('button', { name: 'Open dialog' }));
    const openResults = await axe(container);
    expect(openResults).toHaveNoViolations();
  });

  it('places SkipToContentLink first in Tab order and links to #main-content', async () => {
    const user = userEvent.setup();
    render(<AccessibleModalHarness />);

    await user.tab();
    const skipLink = screen.getByRole('link', { name: 'Skip to main content' });
    expect(skipLink).toHaveFocus();
    expect(skipLink).toHaveAttribute('href', '#main-content');
  });

  it('traps Tab and Shift+Tab inside an open modal and returns focus on close', async () => {
    const user = userEvent.setup();
    render(<AccessibleModalHarness />);

    const trigger = screen.getByRole('button', { name: 'Open dialog' });
    trigger.focus();
    await user.keyboard('{Enter}');

    const firstAction = screen.getByRole('button', { name: 'First action' });
    const closeBtn = screen.getByRole('button', { name: 'Close dialog' });

    // First focusable element inside dialog receives focus
    expect(firstAction).toHaveFocus();

    // Tab moves to close button
    await user.tab();
    expect(closeBtn).toHaveFocus();

    // Tab wraps back to first focusable element inside dialog
    await user.tab();
    expect(firstAction).toHaveFocus();

    // Shift+Tab wraps back to last focusable element inside dialog
    await user.tab({ shift: true });
    expect(closeBtn).toHaveFocus();

    // Closing returns focus to the trigger button
    await user.keyboard('{Enter}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('renders LiveRegion with appropriate ARIA role and politeness', () => {
    const { rerender } = render(
      <LiveRegion politeness="polite">Saved successfully</LiveRegion>
    );
    const politeEl = screen.getByRole('status');
    expect(politeEl).toHaveAttribute('aria-live', 'polite');
    expect(politeEl).toHaveAttribute('aria-atomic', 'true');

    rerender(<LiveRegion politeness="assertive">Connection lost</LiveRegion>);
    const assertiveEl = screen.getByRole('alert');
    expect(assertiveEl).toHaveAttribute('aria-live', 'assertive');
  });
});

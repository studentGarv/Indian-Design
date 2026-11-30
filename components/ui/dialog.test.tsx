import React from 'react';
import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Dialog } from './dialog';

function DialogHarness({
  onInteractOutside,
}: {
  onInteractOutside?: (event: React.MouseEvent<HTMLDivElement>) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  return (
    <div>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
      >
        Open confirmation
      </button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        triggerRef={triggerRef}
        title="Confirm submission"
        description="Please review your details before submitting."
        onInteractOutside={onInteractOutside}
      >
        <button type="button">Confirm action</button>
      </Dialog>
    </div>
  );
}

describe('Dialog', () => {
  beforeAll(() => {
    // jsdom returns null for offsetParent on all elements; useFocusTrap checks offsetParent !== null
    Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
      configurable: true,
      get() {
        return this.style?.display === 'none' ? null : document.body;
      },
    });
  });

  it('has no axe violations in open state and announces via LiveRegion', async () => {
    const { container } = render(
      <Dialog
        open
        title="Confirm submission"
        description="Please review your details before submitting."
      >
        <button type="button">Confirm action</button>
      </Dialog>
    );

    const dialog = screen.getByRole('dialog', { name: 'Confirm submission' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Dialog opened: Confirm submission'
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('traps focus when open, closes on Escape, and returns focus to trigger', async () => {
    const user = userEvent.setup();
    render(<DialogHarness />);

    const trigger = screen.getByRole('button', { name: 'Open confirmation' });
    await user.click(trigger);

    const closeBtn = screen.getByRole('button', { name: 'Close dialog' });
    const actionBtn = screen.getByRole('button', { name: 'Confirm action' });
    expect(closeBtn).toHaveFocus();

    await user.tab();
    expect(actionBtn).toHaveFocus();

    await user.tab();
    expect(closeBtn).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(
      screen.queryByRole('dialog', { name: 'Confirm submission' })
    ).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('calls onInteractOutside when clicking backdrop and respects preventDefault', async () => {
    const user = userEvent.setup();
    const onInteractOutside = vi.fn((e: React.MouseEvent<HTMLDivElement>) => {
      e.preventDefault();
    });
    render(<DialogHarness onInteractOutside={onInteractOutside} />);

    await user.click(screen.getByRole('button', { name: 'Open confirmation' }));
    const dialog = screen.getByRole('dialog', { name: 'Confirm submission' });
    const backdrop = dialog.parentElement as HTMLElement;
    await user.click(backdrop);

    expect(onInteractOutside).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole('dialog', { name: 'Confirm submission' })
    ).toBeInTheDocument();
  });
});

import React from 'react';
import { describe, it, expect, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Sheet, type SheetSide } from './sheet';

function SheetHarness({ side = 'right' }: { side?: SheetSide }) {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  return (
    <div>
      <button ref={triggerRef} type="button" onClick={() => setOpen(true)}>
        Open filters
      </button>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        triggerRef={triggerRef}
        side={side}
        title="Filter results"
        description="Narrow down services by state and category."
      >
        <button type="button">Apply filters</button>
      </Sheet>
    </div>
  );
}

describe('Sheet', () => {
  beforeAll(() => {
    Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
      configurable: true,
      get() {
        return this.style?.display === 'none' ? null : document.body;
      },
    });
  });

  it.each(['left', 'right', 'bottom'] as const)(
    'has no axe violations in open state for side=%s',
    async (side) => {
      const { container } = render(
        <Sheet open side={side} title="Navigation menu">
          <a href="/services">All services</a>
        </Sheet>
      );

      const sheet = screen.getByRole('dialog', { name: 'Navigation menu' });
      expect(sheet).toHaveAttribute('aria-modal', 'true');
      if (side === 'bottom') {
        expect(sheet).toHaveClass('pb-[env(safe-area-inset-bottom)]');
      }

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    }
  );

  it('traps focus, closes on Escape, and returns focus to trigger', async () => {
    const user = userEvent.setup();
    render(<SheetHarness side="right" />);

    const trigger = screen.getByRole('button', { name: 'Open filters' });
    await user.click(trigger);

    const closeBtn = screen.getByRole('button', { name: 'Close panel' });
    const applyBtn = screen.getByRole('button', { name: 'Apply filters' });
    expect(closeBtn).toHaveFocus();

    await user.tab();
    expect(applyBtn).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(
      screen.queryByRole('dialog', { name: 'Filter results' })
    ).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});

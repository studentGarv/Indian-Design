import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Tooltip, TooltipTrigger, TooltipContent } from './tooltip';
import { Button } from './button';

describe('Tooltip', () => {
  it('renders supplementary tooltip and trigger retains independent accessible name with no axe violations', async () => {
    const { container } = render(
      <Tooltip defaultOpen delayDuration={0}>
        <TooltipTrigger asChild>
          <Button variant="secondary">Verify PAN</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          Checks your 10-character Permanent Account Number.
        </TooltipContent>
      </Tooltip>
    );

    const trigger = screen.getByRole('button', { name: 'Verify PAN' });
    expect(trigger).toHaveAccessibleName('Verify PAN');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it.each(['top', 'right', 'bottom', 'left'] as const)(
    'supports side=%s without axe violations',
    async (side) => {
      const { container } = render(
        <Tooltip defaultOpen>
          <TooltipTrigger asChild>
            <Button variant="secondary">Help info</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>Supplementary hint</TooltipContent>
        </Tooltip>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    }
  );
});

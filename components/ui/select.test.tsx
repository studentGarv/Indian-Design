import React from 'react';
import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Select, type SelectOption } from './select';

const sampleOptions: SelectOption[] = [
  { value: 'mh', label: 'Maharashtra' },
  { value: 'ka', label: 'Karnataka' },
  { value: 'tn', label: 'Tamil Nadu' },
  { value: 'dl', label: 'Delhi' },
];

describe('Select', () => {
  beforeAll(() => {
    if (!Element.prototype.scrollIntoView) {
      Element.prototype.scrollIntoView = vi.fn();
    }
  });

  it('renders native select by default and has no axe violations', async () => {
    const { container } = render(
      <div>
        <label htmlFor="state-select">State</label>
        <Select id="state-select" options={sampleOptions} placeholder="Select state" />
      </div>
    );
    const select = screen.getByLabelText('State');
    expect(select.tagName).toBe('SELECT');

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('selects an option in native mode and fires onValueChange', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select
        aria-label="State"
        options={sampleOptions}
        onValueChange={onValueChange}
      />
    );
    const select = screen.getByLabelText('State');
    await user.selectOptions(select, 'ka');
    expect(select).toHaveValue('ka');
    expect(onValueChange).toHaveBeenCalledWith('ka');
  });

  it('renders searchable Command/Popover variant when searchable=true and has no axe violations', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { container } = render(
      <div>
        <label id="searchable-label" htmlFor="searchable-select">
          District
        </label>
        <Select
          id="searchable-select"
          searchable
          aria-labelledby="searchable-label"
          options={sampleOptions}
          placeholder="Choose state"
          onValueChange={onValueChange}
        />
      </div>
    );

    const trigger = screen.getByRole('combobox', { name: 'District' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    const closedResults = await axe(container);
    expect(closedResults).toHaveNoViolations();

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    const searchInput = screen.getByPlaceholderText('Search options...');
    await user.type(searchInput, 'Tamil');
    const option = screen.getByRole('option', { name: 'Tamil Nadu' });
    await user.click(option);

    expect(onValueChange).toHaveBeenCalledWith('tn');
    expect(trigger).toHaveTextContent('Tamil Nadu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes searchable popover on Escape key', async () => {
    const user = userEvent.setup();
    render(
      <Select
        searchable
        aria-label="State"
        options={sampleOptions}
        placeholder="Choose state"
      />
    );
    const trigger = screen.getByRole('combobox', { name: 'State' });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('contains zero raw hex values in rendered innerHTML', () => {
    const { container } = render(
      <Select aria-label="State" options={sampleOptions} />
    );
    expect(container.innerHTML).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });
});

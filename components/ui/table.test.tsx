import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Table, type TableColumn } from './table';

interface ApplicationRow {
  id: string;
  service: string;
  fee: number;
  status: string;
}

const rows: ApplicationRow[] = [
  { id: 'APP-101', service: 'Income Certificate', fee: 50, status: 'Approved' },
  { id: 'APP-102', service: 'Caste Certificate', fee: 30, status: 'Pending' },
];

const columns: TableColumn<ApplicationRow>[] = [
  {
    id: 'id',
    header: 'Application ID',
    cell: (row) => row.id,
  },
  {
    id: 'service',
    header: 'Service',
    cell: (row) => row.service,
    sortable: true,
    sortValue: (row) => row.service,
  },
  {
    id: 'fee',
    header: 'Fee (INR)',
    cell: (row) => `₹${row.fee}`,
    sortable: true,
    sortValue: (row) => row.fee,
    align: 'right',
  },
];

describe('Table', () => {
  it('renders table with caption and mobile stacked-card region, with no axe violations', async () => {
    const { container } = render(
      <Table
        data={rows}
        columns={columns}
        caption="Recent service applications"
        getRowKey={(row) => row.id}
        mobileRenderer={(row) => (
          <div>
            <strong>{row.service}</strong>
            <span>{row.id}</span>
          </div>
        )}
      />
    );

    expect(screen.getByRole('table', { name: 'Recent service applications' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Recent service applications' })).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('sorts sortable columns and updates aria-sort attribute', async () => {
    const user = userEvent.setup();
    render(
      <Table
        data={rows}
        columns={columns}
        caption="Applications"
        getRowKey={(row) => row.id}
        mobileRenderer={(row) => <div>{row.service}</div>}
      />
    );

    const feeHeader = screen.getByRole('columnheader', { name: /Fee/ });
    expect(feeHeader).toHaveAttribute('aria-sort', 'none');

    const sortBtn = within(feeHeader).getByRole('button', { name: /Fee/ });
    await user.click(sortBtn);
    expect(feeHeader).toHaveAttribute('aria-sort', 'ascending');

    const bodyRows = screen.getAllByRole('row').slice(1);
    expect(bodyRows[0]).toHaveTextContent('APP-102');

    await user.click(sortBtn);
    expect(feeHeader).toHaveAttribute('aria-sort', 'descending');
    const descRows = screen.getAllByRole('row').slice(1);
    expect(descRows[0]).toHaveTextContent('APP-101');
  });

  it('renders emptyState when data is empty', async () => {
    const { container } = render(
      <Table
        data={[]}
        columns={columns}
        caption="Applications"
        mobileRenderer={() => null}
        emptyState={<p>No applications found.</p>}
      />
    );
    expect(screen.getByText('No applications found.')).toBeInTheDocument();
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

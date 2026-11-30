'use client';

import * as React from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface TableColumn<T> {
  id: string;
  header: React.ReactNode;
  /**
   * Renders the cell content for a given row.
   */
  cell: (row: T) => React.ReactNode;
  sortable?: boolean;
  /**
   * Returns a comparable primitive value for sorting when sortable is true.
   */
  sortValue?: (row: T) => string | number;
  align?: 'left' | 'center' | 'right';
}

export interface TableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  /**
   * Renders a stacked-card representation of a row below the `md:` breakpoint.
   */
  mobileRenderer: (row: T, index: number) => React.ReactNode;
  /**
   * Accessible table caption describing the dataset.
   */
  caption: string;
  emptyState?: React.ReactNode;
  getRowKey?: (row: T, index: number) => string | number;
  className?: string;
}

type SortDirection = 'ascending' | 'descending';

export function Table<T>({
  data,
  columns,
  mobileRenderer,
  caption,
  emptyState,
  getRowKey,
  className,
}: TableProps<T>) {
  const [sortState, setSortState] = React.useState<{
    columnId: string;
    direction: SortDirection;
  } | null>(null);

  const sortedData = React.useMemo(() => {
    if (!sortState) return data;
    const col = columns.find((c) => c.id === sortState.columnId);
    if (!col || !col.sortable) return data;

    const getSortVal = col.sortValue ?? ((row: T) => String(col.cell(row) ?? ''));
    const copy = [...data];
    copy.sort((a, b) => {
      const aVal = getSortVal(a);
      const bVal = getSortVal(b);
      if (aVal < bVal) return sortState.direction === 'ascending' ? -1 : 1;
      if (aVal > bVal) return sortState.direction === 'ascending' ? 1 : -1;
      return 0;
    });
    return copy;
  }, [data, columns, sortState]);

  const handleSort = (columnId: string) => {
    setSortState((prev) => {
      if (!prev || prev.columnId !== columnId) {
        return { columnId, direction: 'ascending' };
      }
      if (prev.direction === 'ascending') {
        return { columnId, direction: 'descending' };
      }
      return null;
    });
  };

  if (data.length === 0 && emptyState) {
    return <div className={className}>{emptyState}</div>;
  }

  return (
    <div className={cn('w-full', className)}>
      {/* Desktop table view (md and above) */}
      <div className="hidden md:block overflow-x-auto rounded-md border border-border-default bg-bg-surface">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="px-4 py-3 text-left text-sm font-semibold text-content-primary border-b border-border-default">
            {caption}
          </caption>
          <thead className="bg-bg-surface-subtle text-content-primary">
            <tr>
              {columns.map((column) => {
                const isSorted = sortState?.columnId === column.id;
                const ariaSort: React.AriaAttributes['aria-sort'] = column.sortable
                  ? isSorted
                    ? sortState.direction
                    : 'none'
                  : undefined;

                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={ariaSort}
                    className={cn(
                      'px-4 py-3 font-semibold text-content-primary border-b border-border-default',
                      column.align === 'right' && 'text-right',
                      column.align === 'center' && 'text-center'
                    )}
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        onClick={() => handleSort(column.id)}
                        className={cn(
                          'inline-flex min-h-target items-center gap-1.5 font-semibold',
                          'text-content-primary hover:text-link',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm'
                        )}
                      >
                        <span>{column.header}</span>
                        {isSorted ? (
                          sortState.direction === 'ascending' ? (
                            <ArrowUp className="h-icon-sm w-icon-sm" aria-hidden="true" />
                          ) : (
                            <ArrowDown className="h-icon-sm w-icon-sm" aria-hidden="true" />
                          )
                        ) : (
                          <ArrowUpDown
                            className="h-icon-sm w-icon-sm text-content-secondary"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-default">
            {sortedData.map((row, index) => (
              <tr
                key={getRowKey ? getRowKey(row, index) : index}
                className="hover:bg-bg-surface-subtle transition-colors duration-fast ease-standard"
              >
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={cn(
                      'px-4 py-3 text-content-primary',
                      column.align === 'right' && 'text-right tabular-nums',
                      column.align === 'center' && 'text-center'
                    )}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked-card view (below md) */}
      <div
        className="flex flex-col gap-3 md:hidden"
        role="region"
        aria-label={caption}
      >
        {sortedData.map((row, index) => (
          <div
            key={getRowKey ? getRowKey(row, index) : index}
            className="rounded-lg border border-border-default bg-bg-surface p-4 shadow-0"
          >
            {mobileRenderer(row, index)}
          </div>
        ))}
      </div>
    </div>
  );
}

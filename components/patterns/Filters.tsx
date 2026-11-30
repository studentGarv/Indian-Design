'use client';

import React, { useReducer, useRef, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Filter, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { useFocusTrap, useReturnFocus } from '@/lib/accessibility';

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterGroup {
  id: string;
  label: string;
  options: FilterOption[];
  multiple?: boolean;
}

export type FilterState = Record<string, string[]>;

export type FilterAction =
  | { type: 'TOGGLE'; groupId: string; value: string; multiple?: boolean }
  | { type: 'SET_ALL'; state: FilterState }
  | { type: 'CLEAR_ALL' };

/**
 * Single shared reducer for filter state across both mobile Sheet/Drawer and desktop sidebar.
 */
export function filtersReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case 'TOGGLE': {
      const current = state[action.groupId] ?? [];
      const exists = current.includes(action.value);
      if (action.multiple !== false) {
        const next = exists
          ? current.filter((v) => v !== action.value)
          : [...current, action.value];
        return { ...state, [action.groupId]: next };
      }
      return {
        ...state,
        [action.groupId]: exists ? [] : [action.value],
      };
    }
    case 'SET_ALL':
      return action.state;
    case 'CLEAR_ALL':
      return {};
    default:
      return state;
  }
}

/**
 * Serializes filter state to URLSearchParams while preserving unrelated params (e.g. locale).
 */
export function syncFiltersToSearchParams(
  currentParams: URLSearchParams,
  filterState: FilterState,
  groupIds: string[]
): URLSearchParams {
  const next = new URLSearchParams(currentParams.toString());
  for (const id of groupIds) {
    next.delete(id);
    const values = filterState[id];
    if (values && values.length > 0) {
      next.set(id, values.join(','));
    }
  }
  return next;
}

export interface FiltersProps {
  groups: FilterGroup[];
  initialState?: FilterState;
  onChange?: (state: FilterState, searchParams: URLSearchParams) => void;
  className?: string;
}

/**
 * Responsive Filters component:
 * - Below lg: renders in a Sheet-style drawer with focus trap and safe-area padding
 * - At lg+: renders inline sidebar
 * Both surfaces share one reducer and synchronize with URLSearchParams.
 */
export function Filters({
  groups,
  initialState = {},
  onChange,
  className,
}: FiltersProps): React.ReactElement {
  const [state, dispatch] = useReducer(filtersReducer, initialState);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(drawerRef, drawerOpen);
  useReturnFocus(triggerRef, drawerOpen);

  const activeCount = Object.values(state).reduce((acc, arr) => acc + arr.length, 0);

  const emitChange = (nextState: FilterState) => {
    const current =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search)
        : new URLSearchParams();
    const updated = syncFiltersToSearchParams(
      current,
      nextState,
      groups.map((g) => g.id)
    );
    onChange?.(nextState, updated);
  };

  const handleToggle = (groupId: string, value: string, multiple?: boolean) => {
    const action: FilterAction = { type: 'TOGGLE', groupId, value, multiple };
    const nextState = filtersReducer(state, action);
    dispatch(action);
    emitChange(nextState);
  };

  const handleClearAll = () => {
    const action: FilterAction = { type: 'CLEAR_ALL' };
    const nextState = filtersReducer(state, action);
    dispatch(action);
    emitChange(nextState);
  };

  const renderFilterGroups = (idPrefix: string) => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-content-primary">
          Filters {activeCount > 0 ? `(${activeCount})` : ''}
        </h2>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="text-sm font-medium text-link underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Clear all
          </button>
        )}
      </div>

      {groups.map((group) => {
        const selected = state[group.id] ?? [];
        return (
          <fieldset key={group.id} className="space-y-2 border-t border-border-default pt-4">
            <legend className="text-sm font-semibold text-content-primary">
              {group.label}
            </legend>
            <div className="space-y-1.5">
              {group.options.map((opt) => {
                const checked = selected.includes(opt.value);
                const inputId = `${idPrefix}-${group.id}-${opt.value}`;
                return (
                  <label
                    key={opt.value}
                    htmlFor={inputId}
                    className="flex min-h-target cursor-pointer items-center justify-between gap-2 rounded-sm px-1 text-sm text-content-primary hover:bg-neutral-50"
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        id={inputId}
                        type={group.multiple === false ? 'radio' : 'checkbox'}
                        name={`${idPrefix}-${group.id}`}
                        checked={checked}
                        onChange={() => handleToggle(group.id, opt.value, group.multiple)}
                        className="h-4 w-4 rounded-sm border-border-strong text-action-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      />
                      <span>{opt.label}</span>
                    </span>
                    {opt.count !== undefined && (
                      <span className="text-xs text-content-secondary">({opt.count})</span>
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );

  return (
    <div className={cn('w-full', className)}>
      {/* Mobile / Tablet trigger + Sheet below lg */}
      <div className="lg:hidden">
        <DialogPrimitive.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DialogPrimitive.Trigger asChild>
            <button
              ref={triggerRef}
              type="button"
              className="inline-flex min-h-target items-center gap-2 rounded-md border border-action-secondary-border bg-bg-surface px-4 py-2 text-sm font-medium text-content-primary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <Filter className="h-icon-sm w-icon-sm" aria-hidden="true" />
              <span>Filters{activeCount > 0 ? ` (${activeCount})` : ''}</span>
            </button>
          </DialogPrimitive.Trigger>

          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-overlay bg-neutral-950/50" />
            <DialogPrimitive.Content
              ref={drawerRef}
              aria-label="Filter options"
              className="fixed inset-x-0 bottom-0 z-drawer max-h-[85vh] overflow-y-auto rounded-t-xl border-t border-border-default bg-bg-surface p-5 pb-[env(safe-area-inset-bottom)] shadow-3 focus:outline-none"
            >
              <div className="mb-4 flex items-center justify-between">
                <DialogPrimitive.Title className="text-lg font-semibold text-content-primary">
                  Filter results
                </DialogPrimitive.Title>
                <DialogPrimitive.Close asChild>
                  <button
                    type="button"
                    aria-label="Close filters"
                    className="inline-flex min-h-target min-w-target items-center justify-center rounded-md text-content-secondary hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  >
                    <X className="h-icon-md w-icon-md" aria-hidden="true" />
                  </button>
                </DialogPrimitive.Close>
              </div>
              {renderFilterGroups('mobile')}
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
      </div>

      {/* Desktop inline sidebar at lg+ */}
      <aside aria-label="Filter results" className="hidden lg:block">
        {renderFilterGroups('desktop')}
      </aside>
    </div>
  );
}

import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import fc from 'fast-check';
import { Home, ListTodo, Search, HelpCircle } from 'lucide-react';
import {
  StickyRegionRegistry,
  MAX_STICKY_REGIONS,
  clearStickyRegions,
  getActiveStickyRegions,
  type StickySlot,
} from '@/lib/layout/StickyRegion';
import { PageShell, type NavItem } from '@/components/shell';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => '/en/tasks',
}));

const navItems: NavItem[] = [
  { label: 'Home', href: '/en', icon: Home },
  { label: 'Tasks', href: '/en/tasks', icon: ListTodo },
  { label: 'Search', href: '/en/search', icon: Search },
  { label: 'Help', href: '/en/help', icon: HelpCircle },
];

describe('P11: Sticky Budget Invariant Property Tests', () => {
  beforeEach(() => {
    clearStickyRegions();
  });

  it('never allows more than MAX_STICKY_REGIONS (2) or duplicate slots across arbitrary register/unregister sequences', () => {
    const opArb = fc.oneof(
      fc.record({
        type: fc.constant('register' as const),
        id: fc.string({ minLength: 1, maxLength: 16 }),
        slot: fc.constantFrom<StickySlot>('top', 'bottom'),
      }),
      fc.record({
        type: fc.constant('unregister' as const),
        id: fc.string({ minLength: 1, maxLength: 16 }),
      }),
      fc.record({
        type: fc.constant('clear' as const),
      })
    );

    fc.assert(
      fc.property(fc.array(opArb, { minLength: 1, maxLength: 100 }), (ops) => {
        const registry = new StickyRegionRegistry();

        for (const op of ops) {
          if (op.type === 'register') {
            const before = registry.getActive();
            const accepted = registry.register(op.id, op.slot);

            if (!accepted) {
              expect(registry.getActive()).toEqual(before);
            }
          } else if (op.type === 'unregister') {
            registry.unregister(op.id);
          } else {
            registry.clear();
          }

          const active = registry.getActive();
          // Core P11 invariant: at most 2 sticky elements simultaneously
          expect(active.length).toBeLessThanOrEqual(MAX_STICKY_REGIONS);
          // At most 1 top and 1 bottom slot
          const topCount = active.filter((r) => r.slot === 'top').length;
          const bottomCount = active.filter((r) => r.slot === 'bottom').length;
          expect(topCount).toBeLessThanOrEqual(1);
          expect(bottomCount).toBeLessThanOrEqual(1);
        }
      }),
      { numRuns: 100 }
    );
  });

  it('PageShell never renders or registers more than 2 sticky regions for any route', () => {
    const routeArb = fc.constantFrom(
      '/en',
      '/hi/tasks',
      '/ta/search',
      '/en/help',
      '/en/account/profile',
      '/en/apply',
      '/en/sign-in',
      '/en/error',
      '/en/not-found',
      '/en/content/about'
    );

    fc.assert(
      fc.property(routeArb, (route) => {
        clearStickyRegions();
        const { container } = render(
          <PageShell currentPath={route} currentLocale="en" navItems={navItems}>
            <div>Content</div>
          </PageShell>
        );

        const stickyNodes = container.querySelectorAll('[data-sticky-region]');
        expect(stickyNodes.length).toBeGreaterThanOrEqual(1);
        expect(stickyNodes.length).toBeLessThanOrEqual(MAX_STICKY_REGIONS);
        expect(getActiveStickyRegions().length).toBeLessThanOrEqual(MAX_STICKY_REGIONS);

        cleanup();
      }),
      { numRuns: 20 }
    );
  });
});

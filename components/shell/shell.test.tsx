import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Home, ListTodo, Search, HelpCircle, User } from 'lucide-react';
import {
  Header,
  DesktopNav,
  MobileNav,
  ResponsiveNav,
  LanguageSelector,
  Footer,
  PageShell,
  type NavItem,
} from './index';
import { clearStickyRegions, getActiveStickyRegions } from '@/lib/layout/StickyRegion';

const mockReplace = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: mockReplace }),
  usePathname: () => '/en/tasks',
}));

const sampleNavItems: NavItem[] = [
  { label: 'Home', href: '/en', icon: Home },
  {
    label: 'Tasks',
    href: '/en/tasks',
    icon: ListTodo,
    children: [
      { label: 'Apply online', href: '/en/apply' },
      { label: 'Check status', href: '/en/tasks/status' },
    ],
  },
  { label: 'Search', href: '/en/search', icon: Search },
  { label: 'Help', href: '/en/help', icon: HelpCircle },
];

describe('Shell Components', () => {
  beforeEach(() => {
    mockReplace.mockClear();
    clearStickyRegions();
  });

  describe('Header (all 4 variants)', () => {
    it.each(['default', 'authenticated', 'task-focused', 'minimal-safe'] as const)(
      'renders %s variant with <header> landmark, LanguageSelector, help link, and zero axe violations',
      async (variant) => {
        const { container } = render(
          <Header
            variant={variant}
            currentPath="/en/tasks"
            currentLocale="en"
            navItems={sampleNavItems}
            user={{ name: 'Asha Devi', email: 'asha@example.in' }}
          />
        );

        const header = screen.getByRole('banner');
        expect(header.tagName).toBe('HEADER');
        expect(header).toHaveAttribute('data-header-variant', variant);

        // Help link and LanguageSelector always reachable in all 4 variants
        expect(screen.getAllByRole('link', { name: /help/i }).length).toBeGreaterThanOrEqual(1);
        expect(screen.getByRole('button', { name: /change language/i })).toBeInTheDocument();

        if (variant === 'task-focused') {
          expect(screen.getByRole('link', { name: /back/i })).toBeInTheDocument();
          expect(
            screen.queryByRole('navigation', { name: /main navigation/i })
          ).not.toBeInTheDocument();
        } else if (variant === 'minimal-safe') {
          expect(
            screen.queryByRole('navigation', { name: /main navigation/i })
          ).not.toBeInTheDocument();
        } else if (variant === 'authenticated') {
          expect(screen.getByRole('button', { name: /asha devi/i })).toBeInTheDocument();
        }

        const results = await axe(container);
        expect(results).toHaveNoViolations();
      }
    );
  });

  describe('DesktopNav', () => {
    it('renders 3–5 links, applies aria-current="page" to active item only, and passes axe', async () => {
      const { container } = render(<DesktopNav items={sampleNavItems} currentPath="/en/search" />);

      const nav = screen.getByRole('navigation', { name: /main navigation/i });
      const activeLinks = nav.querySelectorAll('[aria-current="page"]');
      expect(activeLinks).toHaveLength(1);
      expect(activeLinks[0]).toHaveTextContent('Search');

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('opens disclosure on click, navigates with ArrowDown, and closes on Escape returning focus', async () => {
      const user = userEvent.setup();
      render(<DesktopNav items={sampleNavItems} currentPath="/en" />);

      const trigger = screen.getByRole('button', { name: /tasks/i });
      expect(trigger).toHaveAttribute('aria-expanded', 'false');

      await user.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      const applyLink = screen.getByRole('link', { name: 'Apply online' });
      expect(applyLink).toBeInTheDocument();

      await user.keyboard('{ArrowDown}');
      expect(applyLink).toHaveFocus();

      await user.keyboard('{Escape}');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).toHaveFocus();
    });
  });

  describe('MobileNav', () => {
    it('renders icon + text labels, safe-area padding, 44px targets, and passes axe', async () => {
      const { container } = render(<MobileNav items={sampleNavItems} currentPath="/en/tasks" />);

      const nav = screen.getByRole('navigation', { name: /mobile navigation/i });
      expect(nav).toHaveClass(
        'fixed',
        'bottom-0',
        'inset-x-0',
        'z-sticky',
        'pb-[env(safe-area-inset-bottom)]'
      );

      const links = within(nav).getAllByRole('link');
      expect(links).toHaveLength(4);
      links.forEach((link) => {
        expect(link).toHaveClass('min-h-target', 'min-w-target');
      });

      const activeLink = within(nav).getByRole('link', { name: 'Tasks' });
      expect(activeLink).toHaveAttribute('aria-current', 'page');
      expect(activeLink).toHaveClass('font-semibold', 'underline');

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('ResponsiveNav', () => {
    it('renders DesktopNav (hidden lg:flex) and MobileNav (lg:hidden) from a single items array', () => {
      render(<ResponsiveNav items={sampleNavItems} currentPath="/en/tasks" />);
      const navs = screen.getAllByRole('navigation');
      expect(navs).toHaveLength(2);
      expect(navs[0]).toHaveClass('hidden', 'lg:flex');
      expect(navs[1]).toHaveClass('lg:hidden');
    });
  });

  describe('LanguageSelector', () => {
    it('renders searchable dropdown for >5 locales in native script without flags', async () => {
      const user = userEvent.setup();
      render(<LanguageSelector currentLocale="hi" />);

      const trigger = screen.getByRole('button', { name: /change language: हिन्दी/i });
      await user.click(trigger);

      const search = screen.getByRole('searchbox', { name: /search languages/i });
      await user.type(search, 'Tamil');

      const tamilOption = screen.getByRole('button', { name: /தமிழ்/i });
      await user.click(tamilOption);

      expect(mockReplace).toHaveBeenCalledWith('/ta/tasks');
    });

    it('renders simple list for <=5 locales', () => {
      render(
        <LanguageSelector
          currentLocale="en"
          locales={[
            { code: 'en', name: 'English', nativeName: 'English' },
            { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
          ]}
        />
      );
      expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
      expect(screen.getByRole('button', { name: 'हिन्दी' })).toHaveAttribute(
        'aria-pressed',
        'false'
      );
    });

    it('displays explicit ContentAvailability disclosure when translation is unavailable', () => {
      render(
        <LanguageSelector currentLocale="ta" isTranslationAvailable={false} fallbackLocale="en" />
      );
      expect(screen.getByRole('status')).toHaveTextContent(
        /not yet available in தமிழ்.*showing English/i
      );
    });
  });

  describe('Footer', () => {
    it('renders <footer> with <nav> link groups and secondary LanguageSelector, zero axe violations', async () => {
      const { container } = render(<Footer currentLocale="en" />);
      const footer = screen.getByRole('contentinfo');
      expect(footer.tagName).toBe('FOOTER');
      expect(
        within(footer).getByRole('navigation', { name: /footer navigation/i })
      ).toBeInTheDocument();
      expect(
        within(footer).getByRole('link', { name: /accessibility statement/i })
      ).toBeInTheDocument();

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('PageShell', () => {
    it('renders SkipToContentLink, Header, <main id="main-content">, Footer, and conditional MobileNav with zero axe violations', async () => {
      const { container } = render(
        <PageShell currentPath="/en/tasks" currentLocale="en" navItems={sampleNavItems}>
          <h1>Tasks</h1>
        </PageShell>
      );

      // All 4 landmarks present
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
      expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

      // Skip link is first focusable link
      const firstLink = container.querySelector('a');
      expect(firstLink).toHaveAttribute('href', '#main-content');

      // Sticky budget: 2 regions (header + mobile-nav)
      expect(getActiveStickyRegions()).toHaveLength(2);

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('omits MobileNav on task-focused routes and registers only Header in StickyRegion', () => {
      render(
        <PageShell
          currentPath="/en/apply/form"
          currentLocale="en"
          navItems={sampleNavItems}
          user={{ name: 'User', icon: User } as never}
        >
          <h1>Apply</h1>
        </PageShell>
      );

      expect(screen.getByRole('banner')).toHaveAttribute('data-header-variant', 'task-focused');
      expect(
        screen.queryByRole('navigation', { name: /mobile navigation/i })
      ).not.toBeInTheDocument();
      expect(getActiveStickyRegions()).toHaveLength(1);
    });
  });
});

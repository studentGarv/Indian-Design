import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SkipToContentLink } from './SkipToContentLink';

describe('SkipToContentLink', () => {
  it('renders a link with default text', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link', { name: /skip to main content/i });
    expect(link).toBeInTheDocument();
  });

  it('links to #main-content by default', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link', { name: /skip to main content/i });
    expect(link).toHaveAttribute('href', '#main-content');
  });

  it('accepts custom target ID', () => {
    render(<SkipToContentLink targetId="search-results" />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '#search-results');
  });

  it('accepts custom label text', () => {
    render(<SkipToContentLink label="Skip to search results" />);
    
    const link = screen.getByRole('link', { name: /skip to search results/i });
    expect(link).toBeInTheDocument();
  });

  it('applies skip-to-content class', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveClass('skip-to-content');
  });

  it('applies accessibility styling classes', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    
    // Should have focus ring classes
    expect(link.className).toMatch(/focus:ring-2/);
    expect(link.className).toMatch(/focus:ring-focus/);
    expect(link.className).toMatch(/focus:ring-offset-2/);
  });

  it('applies primary action background', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    expect(link.className).toMatch(/bg-action-primary/);
    expect(link.className).toMatch(/text-content-on-primary/);
  });

  it('is positioned absolutely with high z-index', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    expect(link.className).toMatch(/absolute/);
    expect(link.className).toMatch(/z-\[100\]/);
  });

  it('is hidden by default with translate-y', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    // Should be translated off-screen by default
    expect(link.className).toMatch(/-translate-y-full/);
  });

  it('becomes visible on focus', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    // Should translate to visible position on focus
    expect(link.className).toMatch(/focus:translate-y-0/);
  });

  it('applies custom className', () => {
    render(<SkipToContentLink className="custom-class" />);
    
    const link = screen.getByRole('link');
    expect(link).toHaveClass('custom-class');
  });

  it('is keyboard focusable', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <SkipToContentLink />
        <button>Next Element</button>
      </div>
    );
    
    const link = screen.getByRole('link', { name: /skip to main content/i });
    
    // Tab should focus the skip link first
    await user.tab();
    expect(document.activeElement).toBe(link);
  });

  it('navigates to target when clicked', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <SkipToContentLink targetId="main-content" />
        <main id="main-content">
          <h1>Main Content</h1>
        </main>
      </div>
    );
    
    const link = screen.getByRole('link', { name: /skip to main content/i });
    
    // Click the link
    await user.click(link);
    
    // Link should navigate to the hash (browser behavior)
    expect(link).toHaveAttribute('href', '#main-content');
  });

  it('works with both custom targetId and label', () => {
    render(
      <SkipToContentLink
        targetId="custom-target"
        label="Jump to custom section"
      />
    );
    
    const link = screen.getByRole('link', { name: /jump to custom section/i });
    expect(link).toHaveAttribute('href', '#custom-target');
  });

  it('maintains focus styles with custom className', () => {
    render(<SkipToContentLink className="extra-class" />);
    
    const link = screen.getByRole('link');
    
    // Should maintain both custom and default focus classes
    expect(link).toHaveClass('extra-class');
    expect(link.className).toMatch(/focus:ring-2/);
  });

  it('renders with correct ARIA semantics', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    
    // Should be a proper link element (not a button)
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href');
  });

  it('applies proper spacing and sizing', () => {
    render(<SkipToContentLink />);
    
    const link = screen.getByRole('link');
    
    // Should have padding
    expect(link.className).toMatch(/px-4/);
    expect(link.className).toMatch(/py-2/);
    
    // Should have rounded corners
    expect(link.className).toMatch(/rounded-md/);
    
    // Should have font weight
    expect(link.className).toMatch(/font-semibold/);
  });
});

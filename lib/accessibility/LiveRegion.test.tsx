import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LiveRegion } from './LiveRegion';

describe('LiveRegion', () => {
  it('renders with role="status" for polite announcements', () => {
    render(
      <LiveRegion politeness="polite">
        5 results found
      </LiveRegion>
    );
    
    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toBeInTheDocument();
    expect(liveRegion).toHaveTextContent('5 results found');
  });

  it('renders with role="alert" for assertive announcements', () => {
    render(
      <LiveRegion politeness="assertive">
        Connection lost. Retrying...
      </LiveRegion>
    );
    
    const liveRegion = screen.getByRole('alert');
    expect(liveRegion).toBeInTheDocument();
    expect(liveRegion).toHaveTextContent('Connection lost. Retrying...');
  });

  it('defaults to polite politeness level', () => {
    render(<LiveRegion>Default message</LiveRegion>);
    
    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toBeInTheDocument();
    expect(liveRegion).toHaveAttribute('aria-live', 'polite');
  });

  it('sets aria-live="polite" for polite announcements', () => {
    render(
      <LiveRegion politeness="polite">
        Loading complete
      </LiveRegion>
    );
    
    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toHaveAttribute('aria-live', 'polite');
  });

  it('sets aria-live="assertive" for assertive announcements', () => {
    render(
      <LiveRegion politeness="assertive">
        Error: Failed to save
      </LiveRegion>
    );
    
    const liveRegion = screen.getByRole('alert');
    expect(liveRegion).toHaveAttribute('aria-live', 'assertive');
  });

  it('sets aria-atomic to true by default', () => {
    render(<LiveRegion>Test message</LiveRegion>);
    
    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toHaveAttribute('aria-atomic', 'true');
  });

  it('allows aria-atomic to be disabled', () => {
    render(<LiveRegion atomic={false}>Test message</LiveRegion>);
    
    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toHaveAttribute('aria-atomic', 'false');
  });

  it('applies custom className', () => {
    render(
      <LiveRegion className="custom-class">
        Test message
      </LiveRegion>
    );
    
    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toHaveClass('custom-class');
  });

  it('renders children correctly', () => {
    render(
      <LiveRegion>
        <span data-testid="child">Child element</span>
      </LiveRegion>
    );
    
    expect(screen.getByTestId('child')).toBeInTheDocument();
    expect(screen.getByTestId('child')).toHaveTextContent('Child element');
  });

  it('handles empty children', () => {
    render(<LiveRegion />);
    
    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toBeInTheDocument();
    expect(liveRegion).toBeEmptyDOMElement();
  });

  it('updates content dynamically', () => {
    const { rerender } = render(
      <LiveRegion politeness="polite">
        Initial message
      </LiveRegion>
    );
    
    expect(screen.getByRole('status')).toHaveTextContent('Initial message');
    
    rerender(
      <LiveRegion politeness="polite">
        Updated message
      </LiveRegion>
    );
    
    expect(screen.getByRole('status')).toHaveTextContent('Updated message');
  });

  it('maintains correct attributes when content changes', () => {
    const { rerender } = render(
      <LiveRegion politeness="assertive">
        First error
      </LiveRegion>
    );
    
    let liveRegion = screen.getByRole('alert');
    expect(liveRegion).toHaveAttribute('aria-live', 'assertive');
    expect(liveRegion).toHaveTextContent('First error');
    
    rerender(
      <LiveRegion politeness="assertive">
        Second error
      </LiveRegion>
    );
    
    liveRegion = screen.getByRole('alert');
    expect(liveRegion).toHaveAttribute('aria-live', 'assertive');
    expect(liveRegion).toHaveTextContent('Second error');
  });

  it('renders complex children', () => {
    render(
      <LiveRegion politeness="polite">
        <div>
          <strong>5 results</strong> found for <em>query</em>
        </div>
      </LiveRegion>
    );
    
    const liveRegion = screen.getByRole('status');
    expect(liveRegion.querySelector('strong')).toHaveTextContent('5 results');
    expect(liveRegion.querySelector('em')).toHaveTextContent('query');
  });
});

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme, getThemeScript } from '@/components/theme-provider';

// Mock component to test useTheme hook
function ThemeConsumer() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <button onClick={toggleTheme} data-testid="toggle-button">
        Toggle Theme
      </button>
    </div>
  );
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    // Clear cookies and HTML attributes before each test
    document.cookie = 'theme=; max-age=0; path=/';
    document.documentElement.removeAttribute('data-theme');
  });

  it('should render children', () => {
    render(
      <ThemeProvider>
        <div data-testid="child">Test Child</div>
      </ThemeProvider>
    );

    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('should provide default theme as light', async () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('theme-value')).toHaveTextContent('light');
    });
  });

  it('should use custom defaultTheme prop', async () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeConsumer />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
    });
  });

  it('should toggle theme from light to dark', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>
    );

    // Wait for initial render
    await waitFor(() => {
      expect(screen.getByTestId('theme-value')).toHaveTextContent('light');
    });

    // Toggle theme
    const toggleButton = screen.getByTestId('toggle-button');
    await user.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
    });
  });

  it('should toggle theme from dark to light', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeConsumer />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('theme-value')).toHaveTextContent('dark');
    });

    const toggleButton = screen.getByTestId('toggle-button');
    await user.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByTestId('theme-value')).toHaveTextContent('light');
    });
  });

  it('should set data-theme attribute on html element', async () => {
    render(
      <ThemeProvider defaultTheme="light">
        <ThemeConsumer />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });
  });

  it('should update data-theme attribute when theme toggles', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    });

    const toggleButton = screen.getByTestId('toggle-button');
    await user.click(toggleButton);

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });
  });

  it('should persist theme preference to cookie', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('theme-value')).toHaveTextContent('light');
    });

    const toggleButton = screen.getByTestId('toggle-button');
    await user.click(toggleButton);

    await waitFor(() => {
      expect(document.cookie).toContain('theme=dark');
    });
  });

  it('should throw error when useTheme is used outside ThemeProvider', () => {
    // Suppress console.error for this test
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<ThemeConsumer />);
    }).toThrow('useTheme must be used within a ThemeProvider');

    consoleError.mockRestore();
  });
});

describe('getThemeScript', () => {
  it('should return a non-empty string', () => {
    const script = getThemeScript();
    expect(script).toBeTruthy();
    expect(typeof script).toBe('string');
  });

  it('should contain cookie reading logic', () => {
    const script = getThemeScript();
    expect(script).toContain('document.cookie');
    expect(script).toContain('theme=');
  });

  it('should contain data-theme attribute setting', () => {
    const script = getThemeScript();
    expect(script).toContain('data-theme');
    expect(script).toContain('setAttribute');
  });

  it('should have fallback to light theme', () => {
    const script = getThemeScript();
    expect(script).toContain('light');
  });

  it('should validate theme value', () => {
    const script = getThemeScript();
    // Script should check for 'light' and 'dark' values
    expect(script).toContain('light');
    expect(script).toContain('dark');
  });
});

describe('ThemeProvider CSS variable behavior', () => {
  it('should not change component class names when theme toggles', async () => {
    const user = userEvent.setup();

    function TestComponent() {
      const { toggleTheme } = useTheme();
      return (
        <div>
          <div className="bg-action-primary-bg text-text-primary" data-testid="styled-element">
            Styled Element
          </div>
          <button onClick={toggleTheme} data-testid="toggle-button">
            Toggle
          </button>
        </div>
      );
    }

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('styled-element')).toBeInTheDocument();
    });

    const styledElement = screen.getByTestId('styled-element');
    const initialClassName = styledElement.className;

    // Toggle theme
    const toggleButton = screen.getByTestId('toggle-button');
    await user.click(toggleButton);

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });

    // Class names should remain identical
    expect(styledElement.className).toBe(initialClassName);
  });
});

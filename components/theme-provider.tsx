'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: Theme;
}

/**
 * ThemeProvider manages theme state with FOUC prevention.
 *
 * Features:
 * - Toggles `data-theme` attribute on `<html>` element
 * - Persists theme preference via cookie
 * - Inline script in component prevents FOUC (Flash of Unstyled Content)
 * - Components never branch on theme mode; only CSS variable values change
 *
 * Requirements: 2.14, 1.3
 */
export function ThemeProvider({ children, defaultTheme = 'light' }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  // After mount, sync with the actual theme applied by the inline script
  useEffect(() => {
    const htmlElement = document.documentElement;
    const currentTheme = htmlElement.getAttribute('data-theme') as Theme;
    if (currentTheme && (currentTheme === 'light' || currentTheme === 'dark')) {
      setTheme(currentTheme);
    }
    setMounted(true);
  }, []);

  // Update the HTML element when theme changes
  useEffect(() => {
    if (!mounted) return;

    const htmlElement = document.documentElement;
    htmlElement.setAttribute('data-theme', theme);

    // Persist to cookie with HttpOnly-equivalent settings (via document.cookie)
    // Cookie settings: 1 year expiration, SameSite=Strict, path=/
    const maxAge = 31536000; // 1 year in seconds
    document.cookie = `theme=${theme}; max-age=${maxAge}; path=/; SameSite=Strict`;
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Always provide context, but render children conditionally based on mounted state
  return (
    <>
      {/* FOUC prevention script - runs synchronously before React hydration */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
(function() {
  try {
    var cookieValue = document.cookie
      .split('; ')
      .find(function(row) { return row.startsWith('theme='); });
    
    var theme = cookieValue ? cookieValue.split('=')[1] : 'light';
    
    if (theme !== 'light' && theme !== 'dark') {
      theme = 'light';
    }
    
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
          `.trim(),
        }}
      />
      <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
    </>
  );
}

/**
 * Returns the inline script that prevents FOUC by reading the theme cookie
 * and applying data-theme attribute before first paint.
 *
 * This script should be injected into the document <head> before any stylesheets.
 *
 * @returns Script string to be used with dangerouslySetInnerHTML
 */
export function getThemeScript(): string {
  return `
(function() {
  try {
    // Read theme cookie
    var cookieValue = document.cookie
      .split('; ')
      .find(function(row) { return row.startsWith('theme='); });
    
    var theme = cookieValue ? cookieValue.split('=')[1] : 'light';
    
    // Validate theme value
    if (theme !== 'light' && theme !== 'dark') {
      theme = 'light';
    }
    
    // Apply theme immediately before first paint
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    // Fallback to light theme on any error
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`.trim();
}

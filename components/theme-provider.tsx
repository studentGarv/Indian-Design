'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
export { getThemeScript } from '@/components/theme-script';

export type Theme = 'light' | 'dark';
export type ThemePreference = 'system' | Theme;
export type StyleMode = 'restrained' | 'balanced' | 'expressive';
export type DensityMode = 'compact' | 'comfortable' | 'spacious';
export type Festival = 'none' | 'diwali' | 'holi' | 'baisakhi' | 'durga-puja';
export type FestivalPreference = 'auto' | Festival;

interface ThemeContextValue {
  /** Resolved colour mode retained for backwards compatibility. */
  theme: Theme;
  themePreference: ThemePreference;
  styleMode: StyleMode;
  density: DensityMode;
  festival: Festival;
  festivalPreference: FestivalPreference;
  toggleTheme: () => void;
  setThemePreference: (theme: ThemePreference) => void;
  setStyleMode: (style: StyleMode) => void;
  setDensity: (density: DensityMode) => void;
  setFestivalPreference: (festival: FestivalPreference) => void;
  resetAppearance: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_PREFERENCES: readonly ThemePreference[] = ['system', 'light', 'dark'];
const STYLE_MODES: readonly StyleMode[] = ['restrained', 'balanced', 'expressive'];
const DENSITIES: readonly DensityMode[] = ['compact', 'comfortable', 'spacious'];
const FESTIVAL_PREFERENCES: readonly FestivalPreference[] = [
  'auto',
  'none',
  'diwali',
  'holi',
  'baisakhi',
  'durga-puja',
];

function isOneOf<T extends string>(value: string | null, options: readonly T[]): value is T {
  return value !== null && options.includes(value as T);
}

function setPreferenceCookie(name: string, value: string) {
  const maxAge = 31536000;
  document.cookie =
    name + '=' + value + '; max-age=' + maxAge + '; path=/; SameSite=Strict';
}

/**
 * Resolve a broad, configurable seasonal window. The date alone is used: no
 * religion, language, location, or identity is inferred.
 */
export function resolveFestivalForDate(date: Date): Festival {
  const marker = (date.getMonth() + 1) * 100 + date.getDate();

  if (marker >= 301 && marker <= 320) return 'holi';
  if (marker >= 410 && marker <= 418) return 'baisakhi';
  if (marker >= 920 && marker <= 1015) return 'durga-puja';
  if (marker >= 1016 && marker <= 1120) return 'diwali';
  return 'none';
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemePreference;
  defaultStyle?: StyleMode;
  defaultDensity?: DensityMode;
  defaultFestival?: FestivalPreference;
}

/**
 * Applies independent appearance axes to the document root. Components consume
 * semantic tokens and do not branch on colour mode in React.
 */
export function ThemeProvider({
  children,
  defaultTheme = 'light',
  defaultStyle = 'balanced',
  defaultDensity = 'comfortable',
  defaultFestival = 'auto',
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme === 'dark' ? 'dark' : 'light');
  const [themePreference, setThemePreference] = useState<ThemePreference>(defaultTheme);
  const [styleMode, setStyleMode] = useState<StyleMode>(defaultStyle);
  const [density, setDensity] = useState<DensityMode>(defaultDensity);
  const [festivalPreference, setFestivalPreference] =
    useState<FestivalPreference>(defaultFestival);
  const [festival, setFestival] = useState<Festival>(
    defaultFestival === 'auto' ? 'none' : defaultFestival
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const hasFirstPaintState = html.getAttribute('data-appearance-ready') === 'true';

    if (hasFirstPaintState) {
      const documentTheme = html.getAttribute('data-theme');
      const documentPreference = html.getAttribute('data-color-scheme');
      const documentStyle = html.getAttribute('data-style');
      const documentDensity = html.getAttribute('data-density');
      const documentFestivalPreference = html.getAttribute('data-festival-preference');
      const documentFestival = html.getAttribute('data-festival');

      if (isOneOf(documentTheme, ['light', 'dark'] as const)) setTheme(documentTheme);
      if (isOneOf(documentPreference, THEME_PREFERENCES)) {
        setThemePreference(documentPreference);
      }
      if (isOneOf(documentStyle, STYLE_MODES)) setStyleMode(documentStyle);
      if (isOneOf(documentDensity, DENSITIES)) setDensity(documentDensity);
      if (isOneOf(documentFestivalPreference, FESTIVAL_PREFERENCES)) {
        setFestivalPreference(documentFestivalPreference);
      }
      if (isOneOf(documentFestival, FESTIVAL_PREFERENCES.slice(1) as readonly Festival[])) {
        setFestival(documentFestival);
      }
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const html = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

    const applyTheme = () => {
      const resolved: Theme =
        themePreference === 'system' ? (media.matches ? 'dark' : 'light') : themePreference;

      setTheme(resolved);
      html.setAttribute('data-theme', resolved);
      html.setAttribute('data-color-scheme', themePreference);
      if (meta) {
        meta.setAttribute('content', themePreference === 'system' ? 'light dark' : themePreference);
      }
    };

    applyTheme();
    if (themePreference === 'system') media.addEventListener?.('change', applyTheme);
    setPreferenceCookie('theme', themePreference);

    return () => media.removeEventListener?.('change', applyTheme);
  }, [mounted, themePreference]);

  useEffect(() => {
    if (!mounted) return;

    const html = document.documentElement;
    const resolvedFestival =
      festivalPreference === 'auto' ? resolveFestivalForDate(new Date()) : festivalPreference;

    setFestival(resolvedFestival);
    html.setAttribute('data-style', styleMode);
    html.setAttribute('data-density', density);
    html.setAttribute('data-festival-preference', festivalPreference);
    html.setAttribute('data-festival', resolvedFestival);

    setPreferenceCookie('style', styleMode);
    setPreferenceCookie('density', density);
    setPreferenceCookie('festival', festivalPreference);
  }, [density, festivalPreference, mounted, styleMode]);

  const toggleTheme = () => {
    setThemePreference(theme === 'light' ? 'dark' : 'light');
  };

  const resetAppearance = () => {
    setThemePreference('system');
    setStyleMode('balanced');
    setDensity('comfortable');
    setFestivalPreference('auto');
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themePreference,
        styleMode,
        density,
        festival,
        festivalPreference,
        toggleTheme,
        setThemePreference,
        setStyleMode,
        setDensity,
        setFestivalPreference,
        resetAppearance,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

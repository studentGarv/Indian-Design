'use client';

import { RotateCcw } from 'lucide-react';
import {
  useTheme,
  type DensityMode,
  type FestivalPreference,
  type StyleMode,
  type ThemePreference,
} from '@/components/theme-provider';

const colourModes: ReadonlyArray<{ value: ThemePreference; label: string }> = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const styleModes: ReadonlyArray<{ value: StyleMode; label: string }> = [
  { value: 'restrained', label: 'Restrained' },
  { value: 'balanced', label: 'Balanced' },
  { value: 'expressive', label: 'Expressive' },
];

const densities: ReadonlyArray<{ value: DensityMode; label: string }> = [
  { value: 'compact', label: 'Compact' },
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'spacious', label: 'Spacious' },
];

const festivals: ReadonlyArray<{ value: FestivalPreference; label: string }> = [
  { value: 'auto', label: 'Automatic for the season' },
  { value: 'none', label: 'Off' },
  { value: 'diwali', label: 'Preview Diwali' },
  { value: 'holi', label: 'Preview Holi' },
  { value: 'baisakhi', label: 'Preview Baisakhi' },
  { value: 'durga-puja', label: 'Preview Durga Puja' },
];

export function ThemeStudio() {
  const {
    theme,
    themePreference,
    styleMode,
    density,
    festival,
    festivalPreference,
    setThemePreference,
    setStyleMode,
    setDensity,
    setFestivalPreference,
    resetAppearance,
  } = useTheme();

  return (
    <section id="theme-studio" className="scaffold-studio" aria-labelledby="theme-studio-title">
      <div className="scaffold-studio__intro">
        <p className="scaffold-eyebrow">Live configuration</p>
        <h2 id="theme-studio-title">Make the central theme your own</h2>
        <p>
          Change each axis independently. Accessibility, semantics, and component behaviour stay
          stable beneath the visual layer.
        </p>
        <p className="scaffold-studio__status" aria-live="polite">
          Current: {styleMode} · {density} · {theme} ·{' '}
          {festival === 'none' ? 'seasonal layer off' : festival.replace('-', ' ')}
        </p>
      </div>

      <div className="scaffold-studio__controls">
        <fieldset className="scaffold-control-group">
          <legend>Expression</legend>
          <div className="scaffold-segmented">
            {styleModes.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={styleMode === option.value}
                onClick={() => setStyleMode(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="scaffold-control-group">
          <legend>Density</legend>
          <div className="scaffold-segmented">
            {densities.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={density === option.value}
                onClick={() => setDensity(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="scaffold-control-group">
          <legend>Colour mode</legend>
          <div className="scaffold-segmented">
            {colourModes.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={themePreference === option.value}
                onClick={() => setThemePreference(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="scaffold-control-group">
          <label htmlFor="festival-theme">Seasonal layer</label>
          <select
            id="festival-theme"
            value={festivalPreference}
            onChange={(event) =>
              setFestivalPreference(event.target.value as FestivalPreference)
            }
          >
            {festivals.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="scaffold-reset" onClick={resetAppearance}>
          <RotateCcw aria-hidden="true" />
          Reset to accessible defaults
        </button>
      </div>
    </section>
  );
}

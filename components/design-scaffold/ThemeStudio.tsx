'use client';

import { RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  useTheme,
  type DensityMode,
  type FestivalPreference,
  type StyleMode,
  type ThemePreference,
} from '@/components/theme-provider';

const colourModes: readonly ThemePreference[] = ['system', 'light', 'dark'];

const styleModes: readonly StyleMode[] = ['restrained', 'balanced', 'expressive'];

const densities: readonly DensityMode[] = ['compact', 'comfortable', 'spacious'];

const festivals: readonly FestivalPreference[] = [
  'auto',
  'none',
  'diwali',
  'holi',
  'baisakhi',
  'durga-puja',
];

function festivalMessageKey(festival: Exclude<FestivalPreference, 'auto' | 'none'>) {
  return festival === 'durga-puja' ? 'durgaPuja' : festival;
}

export function ThemeStudio() {
  const t = useTranslations('appearance');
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
        <p className="scaffold-eyebrow">{t('liveConfiguration')}</p>
        <h2 id="theme-studio-title">{t('title')}</h2>
        <p>{t('description')}</p>
        <p className="scaffold-studio__status" aria-live="polite">
          {t('current')}: {t(styleMode)} · {t(density)} · {t(theme)} ·{' '}
          {festival === 'none'
            ? t('seasonalOff')
            : t(festivalMessageKey(festival))}
        </p>
      </div>

      <div className="scaffold-studio__controls">
        <fieldset className="scaffold-control-group">
          <legend>{t('expression')}</legend>
          <div className="scaffold-segmented">
            {styleModes.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={styleMode === option}
                onClick={() => setStyleMode(option)}
              >
                {t(option)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="scaffold-control-group">
          <legend>{t('density')}</legend>
          <div className="scaffold-segmented">
            {densities.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={density === option}
                onClick={() => setDensity(option)}
              >
                {t(option)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="scaffold-control-group">
          <legend>{t('colourMode')}</legend>
          <div className="scaffold-segmented">
            {colourModes.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={themePreference === option}
                onClick={() => setThemePreference(option)}
              >
                {t(option)}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="scaffold-control-group">
          <label htmlFor="festival-theme">{t('seasonalLayer')}</label>
          <select
            id="festival-theme"
            value={festivalPreference}
            onChange={(event) => setFestivalPreference(event.target.value as FestivalPreference)}
          >
            {festivals.map((option) => (
              <option key={option} value={option}>
                {option === 'auto'
                  ? t('auto')
                  : option === 'none'
                    ? t('off')
                    : t('preview', { festival: t(festivalMessageKey(option)) })}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="scaffold-reset" onClick={resetAppearance}>
          <RotateCcw aria-hidden="true" />
          {t('reset')}
        </button>
      </div>
    </section>
  );
}

'use client';

import { useTheme } from '@/components/theme-provider';

const festivalNames = {
  diwali: 'Diwali',
  holi: 'Holi',
  baisakhi: 'Baisakhi',
  'durga-puja': 'Durga Puja',
} as const;

function Diya() {
  return (
    <span className="festival-diya">
      <span className="festival-diya__flame" />
      <span className="festival-diya__bowl" />
    </span>
  );
}

export function FestivalFrame() {
  return (
    <div className="festival-frame" aria-hidden="true">
      <div className="festival-lights">
        {Array.from({ length: 14 }, (_, index) => (
          <span key={index} className="festival-light">
            <span />
          </span>
        ))}
      </div>

      <div className="festival-diya-rail festival-diya-rail--start">
        {Array.from({ length: 5 }, (_, index) => (
          <Diya key={index} />
        ))}
      </div>
      <div className="festival-diya-rail festival-diya-rail--end">
        {Array.from({ length: 5 }, (_, index) => (
          <Diya key={index} />
        ))}
      </div>

      <div className="festival-holi-cloud festival-holi-cloud--one" />
      <div className="festival-holi-cloud festival-holi-cloud--two" />
      <div className="festival-baisakhi-edge" />
      <div className="festival-durga-arch" />
    </div>
  );
}

export function SeasonalNotice() {
  const { festival, setFestivalPreference } = useTheme();

  if (festival === 'none') return null;

  return (
    <aside className="seasonal-notice" aria-label="Active seasonal theme">
      <span className="seasonal-notice__mark" aria-hidden="true" />
      <p>
        Seasonal theme: <strong>{festivalNames[festival]}</strong>
      </p>
      <button type="button" onClick={() => setFestivalPreference('none')}>
        Turn off
      </button>
    </aside>
  );
}

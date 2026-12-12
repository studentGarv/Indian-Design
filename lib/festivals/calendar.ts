import type { Festival } from '@/components/theme-provider';

export interface FestivalWindow {
  festival: Exclude<Festival, 'none'>;
  start: `${number}-${number}`;
  end: `${number}-${number}`;
  observedOn: `${number}-${number}`;
}

/**
 * Curated seasonal windows for the central scaffold.
 *
 * Moving lunar dates are reviewed year by year instead of being approximated
 * with broad month ranges. Windows are intentionally short and only control a
 * decorative, user-dismissible layer. Baisakhi uses a two-day window where
 * regional calendars can differ by a day.
 */
export const FESTIVAL_WINDOWS: Readonly<Record<number, readonly FestivalWindow[]>> = {
  2026: [
    { festival: 'holi', start: '03-03', end: '03-05', observedOn: '03-04' },
    { festival: 'baisakhi', start: '04-13', end: '04-14', observedOn: '04-14' },
    { festival: 'durga-puja', start: '10-17', end: '10-21', observedOn: '10-20' },
    { festival: 'diwali', start: '11-06', end: '11-10', observedOn: '11-08' },
  ],
  2027: [
    { festival: 'holi', start: '03-22', end: '03-23', observedOn: '03-23' },
    { festival: 'baisakhi', start: '04-13', end: '04-14', observedOn: '04-14' },
    { festival: 'durga-puja', start: '10-06', end: '10-10', observedOn: '10-09' },
    { festival: 'diwali', start: '10-27', end: '10-31', observedOn: '10-29' },
  ],
  2028: [
    { festival: 'holi', start: '03-10', end: '03-12', observedOn: '03-11' },
    { festival: 'baisakhi', start: '04-13', end: '04-14', observedOn: '04-13' },
    { festival: 'durga-puja', start: '09-24', end: '09-28', observedOn: '09-27' },
    { festival: 'diwali', start: '10-15', end: '10-19', observedOn: '10-17' },
  ],
} as const;

function toMonthDay(date: Date): `${number}-${number}` {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}` as `${number}-${number}`;
}

export function resolveFestivalForDate(date: Date): Festival {
  if (Number.isNaN(date.getTime())) return 'none';

  const windows = FESTIVAL_WINDOWS[date.getFullYear()];
  if (!windows) return 'none';

  const monthDay = toMonthDay(date);
  return (
    windows.find(({ start, end }) => monthDay >= start && monthDay <= end)?.festival ?? 'none'
  );
}

export function getFestivalWindow(
  year: number,
  festival: Exclude<Festival, 'none'>
): FestivalWindow | undefined {
  return FESTIVAL_WINDOWS[year]?.find((window) => window.festival === festival);
}

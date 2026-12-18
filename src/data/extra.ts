// Derived from the verbatim copy in site.ts (no new copy here).
import { northern } from './site';

// Northern Outliers 2026-2027 block dates (from northern.dates), as ISO dates.
const monthIdx: Record<string, number> = { Sep: 8, Oct: 9, Nov: 10, Dec: 11, Jan: 0, Feb: 1, Mar: 2, Apr: 3 };
export const northernSessions = northern.dates.flatMap(({ m, d }) => {
  const days = [...d.matchAll(/(\d+)(st|nd|rd|th)/g)].map((x) => Number(x[1]));
  const year = monthIdx[m] >= 8 ? 2026 : 2027;
  return days.map((day) => `${year}-${String(monthIdx[m] + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`);
});

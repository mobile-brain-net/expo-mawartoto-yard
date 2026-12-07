import { formatYardDate, yardDayLabel } from './yardDays';
import type { YardRow } from './yardTypes';

export type YardDayGroup = {
  dayKey: string;
  label: string;
  dateLine: string;
  rows: YardRow[];
};

export function groupYardDays(
  rows: readonly YardRow[],
  todayKey: string,
  yesterdayKey: string,
): YardDayGroup[] {
  const keys = new Set<string>([todayKey, yesterdayKey]);
  for (const row of rows) {
    keys.add(row.dayKey);
  }

  return [...keys]
    .sort((left, right) => (left < right ? 1 : left > right ? -1 : 0))
    .map((dayKey) => ({
      dayKey,
      label: yardDayLabel(dayKey, todayKey, yesterdayKey),
      dateLine: formatYardDate(dayKey),
      rows: rows.filter((row) => row.dayKey === dayKey),
    }));
}

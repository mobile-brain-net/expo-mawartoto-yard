import { yardDayKey } from './yardDays';
import { strikeStandingOnDay } from './yardStore';
import type { YardRow } from './yardTypes';

export function strikeYardRow(): YardRow | null {
  return strikeStandingOnDay(yardDayKey(-1));
}

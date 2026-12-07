import { useSyncExternalStore } from 'react';

import { yardDayKey } from './yardDays';
import { getYardSnapshot, subscribeYardBook } from './yardStore';
import type { YardRow } from './yardTypes';

export function useYardRow(): {
  ready: boolean;
  rows: readonly YardRow[];
  todayKey: string;
  yesterdayKey: string;
  standingStems: number;
  yesterdayStanding: number;
} {
  const snapshot = useSyncExternalStore(subscribeYardBook, getYardSnapshot, getYardSnapshot);
  const todayKey = yardDayKey(0);
  const yesterdayKey = yardDayKey(-1);
  const standing = snapshot.book.rows.filter((row) => !row.struck);
  const yesterdayStanding = standing.filter((row) => row.dayKey === yesterdayKey).length;

  return {
    ready: snapshot.ready,
    rows: snapshot.book.rows,
    todayKey,
    yesterdayKey,
    standingStems: standing.length,
    yesterdayStanding,
  };
}

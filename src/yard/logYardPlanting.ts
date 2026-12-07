import { appendYardPlanting } from './yardStore';
import type { YardRow, YardVariety } from './yardTypes';

export function logYardPlanting(variety: YardVariety, dayKey: string): YardRow {
  return appendYardPlanting(variety, dayKey);
}

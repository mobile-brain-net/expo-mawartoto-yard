import { yardColors } from '../theme/yardColors';
import { groupYardDays } from './groupYardDays';
import type { YardRow } from './yardTypes';

function escapeYardPage(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderYardDayPage(input: {
  rows: readonly YardRow[];
  todayKey: string;
  yesterdayKey: string;
  standingStems: number;
}): string {
  const days = groupYardDays(input.rows, input.todayKey, input.yesterdayKey);
  const stemLine =
    input.standingStems === 1
      ? '1 stem is standing in the bed.'
      : `${input.standingStems} stems are standing in the bed.`;
  const sections = days
    .map((day) => {
      const body =
        day.rows.length === 0
          ? '<p class="empty">Nothing planted on this day.</p>'
          : `<ul>${day.rows
              .map((row) => {
                const state = row.struck ? 'Struck' : 'Standing';
                return `<li><span>${escapeYardPage(row.variety)}</span><em>${state}</em></li>`;
              })
              .join('')}</ul>`;
      return `<section><h2>${escapeYardPage(day.label)}</h2><p class="date">${escapeYardPage(day.dateLine)}</p>${body}</section>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${yardColors.field}; color: ${yardColors.letter}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: ${yardColors.rose}; font-size: 16px; line-height: 1.4; margin: 0; }
  h2 { font-size: 13px; letter-spacing: 0.4px; text-transform: uppercase; color: ${yardColors.leaf}; margin: 22px 0 0; }
  .date { font-size: 20px; font-weight: 700; margin: 4px 0 8px; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 10px 0; border-top: 1px solid rgba(244,183,200,0.45); font-size: 17px; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${yardColors.rose}; font-size: 13px; }
  .empty { color: ${yardColors.rose}; }
</style>
</head>
<body>
  <h1>The day</h1>
  <p class="lead">${escapeYardPage(stemLine)}</p>
  ${sections}
</body>
</html>`;
}

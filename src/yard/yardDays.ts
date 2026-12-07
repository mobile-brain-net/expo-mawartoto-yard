const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export function yardDayKey(offsetDays: number, from = new Date()): string {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  date.setDate(date.getDate() + offsetDays);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function yardDateParts(dayKey: string): { year: number; month: number; day: number } {
  const [year, month, day] = dayKey.split('-').map((part) => Number(part));
  return { year, month, day };
}

export function formatYardDate(dayKey: string): string {
  const { year, month, day } = yardDateParts(dayKey);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

export function yardWeekday(dayKey: string): string {
  const { year, month, day } = yardDateParts(dayKey);
  return WEEKDAYS[new Date(year, month - 1, day).getDay()];
}

export function yardDayLabel(dayKey: string, todayKey: string, yesterdayKey: string): string {
  if (dayKey === todayKey) {
    return 'Today';
  }
  if (dayKey === yesterdayKey) {
    return 'Yesterday';
  }
  return yardWeekday(dayKey);
}

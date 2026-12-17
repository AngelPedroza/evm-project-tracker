import type { DateOnly } from '@/shared/api/types';

const MONTH_ABBREVIATIONS = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
] as const;

const DATE_PART_SEPARATOR = '-';

/** Writes a `YYYY-MM-DD` date the way the UI does: `16 dic 2026`. */
export function formatShortDate(date: DateOnly): string {
  const [year, month, day] = date.split(DATE_PART_SEPARATOR);
  const monthName = MONTH_ABBREVIATIONS[Number(month) - 1];

  return `${Number(day)} ${monthName} ${year}`;
}

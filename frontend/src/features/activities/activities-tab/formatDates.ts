import type { DateOnly, DateTime } from '@/shared/api/types';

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
const DATE_ONLY_SEPARATOR = '-';
const FIRST_MONTH_NUMBER = 1;

function dayAndMonth(day: number, monthIndex: number): string {
  return `${day} ${MONTH_ABBREVIATIONS[monthIndex]}`;
}

/** `2026-12-07` → `7 dic 2026`. Reads the text as it comes, with no time zone. */
export function formatDateOnly(date: DateOnly): string {
  const [year, month, day] = date.split(DATE_ONLY_SEPARATOR).map(Number);
  return `${dayAndMonth(day, month - FIRST_MONTH_NUMBER)} ${year}`;
}

/** `2026-12-14T15:30:00.000Z` → `14 dic`, in UTC: the same day the API uses as today. */
export function formatDayAndMonth(dateTime: DateTime): string {
  const date = new Date(dateTime);
  return dayAndMonth(date.getUTCDate(), date.getUTCMonth());
}

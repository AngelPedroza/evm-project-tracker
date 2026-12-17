import type { DateOnly } from '@/shared/api/types';
import { parseDateOnly, toDateOnly } from '@/shared/format/dateOnly';

const ONE_DAY = 1;

/**
 * The day after `date`: `2026-12-31` → `2027-01-01`. Counted in UTC so the
 * device time zone cannot move the day. The date fields of projects and
 * activities use it for the earliest end date.
 */
export function nextDay(date: DateOnly): DateOnly {
  const { year, month, day } = parseDateOnly(date);
  const next = new Date(Date.UTC(year, month - 1, day + ONE_DAY));
  return toDateOnly({
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  });
}

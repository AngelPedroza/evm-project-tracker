import { parseDateOnly, toDateOnly } from '@/shared/format/dateOnly';

const ONE_DAY = 1;

/** The day after `date`, both as `YYYY-MM-DD`. `Date.UTC` carries the day over to the next month. */
export function nextDay(date: string): string {
  const { year, month, day } = parseDateOnly(date);
  const next = new Date(Date.UTC(year, month - 1, day + ONE_DAY));
  return toDateOnly({
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  });
}

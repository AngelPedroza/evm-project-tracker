import { parseDateOnly, toDateOnly } from '@/shared/format/dateOnly';

const MONTHS_PER_YEAR = 12;
const FIRST_DAY_OF_MONTH = 1;
const JANUARY = 1;
const DECEMBER = 12;
/** `Date.UTC(year, month, 0)` is the last day of the month before `month` (0-based). */
const DAY_BEFORE_FIRST = 0;

/** The days a calendar lets the user choose. A missing limit means no limit on that side. */
export type DateRange = {
  minDate?: string;
  maxDate?: string;
};

/** Today in UTC, as `YYYY-MM-DD`: the same day the API uses as the cutoff date. */
export function todayDateOnly(): string {
  const now = new Date();
  return toDateOnly({
    year: now.getUTCFullYear(),
    month: now.getUTCMonth() + 1,
    day: now.getUTCDate(),
  });
}

/** The first day of the month of `date`. Months are identified by their first day. */
export function monthStartOf(date: string): string {
  const { year, month } = parseDateOnly(date);
  return toDateOnly({ year, month, day: FIRST_DAY_OF_MONTH });
}

export function addMonths(date: string, count: number): string {
  const { year, month } = parseDateOnly(date);
  const monthIndex = year * MONTHS_PER_YEAR + (month - 1) + count;
  return toDateOnly({
    year: Math.floor(monthIndex / MONTHS_PER_YEAR),
    month: (monthIndex % MONTHS_PER_YEAR) + 1,
    day: FIRST_DAY_OF_MONTH,
  });
}

export function addYears(date: string, count: number): string {
  return addMonths(date, count * MONTHS_PER_YEAR);
}

export function firstMonthOfYear(year: number): string {
  return toDateOnly({ year, month: JANUARY, day: FIRST_DAY_OF_MONTH });
}

export function lastMonthOfYear(year: number): string {
  return toDateOnly({ year, month: DECEMBER, day: FIRST_DAY_OF_MONTH });
}

export function isSameMonth(first: string, second: string): boolean {
  return monthStartOf(first) === monthStartOf(second);
}

function monthEndOf(date: string): string {
  const { year, month } = parseDateOnly(date);
  const lastDay = new Date(Date.UTC(year, month, DAY_BEFORE_FIRST)).getUTCDate();
  return toDateOnly({ year, month, day: lastDay });
}

/** `YYYY-MM-DD` texts sort like the dates they name, so they compare as text. */
export function isWithinRange(date: string, { minDate, maxDate }: DateRange): boolean {
  return (minDate === undefined || date >= minDate) && (maxDate === undefined || date <= maxDate);
}

/** Whether at least one day of the month of `date` can be chosen. */
export function hasSelectableDay(date: string, { minDate, maxDate }: DateRange): boolean {
  return (
    (minDate === undefined || monthEndOf(date) >= minDate) &&
    (maxDate === undefined || monthStartOf(date) <= maxDate)
  );
}

/** The closest day to `date` that can be chosen. */
export function clampToRange(date: string, { minDate, maxDate }: DateRange): string {
  if (minDate !== undefined && date < minDate) {
    return minDate;
  }
  if (maxDate !== undefined && date > maxDate) {
    return maxDate;
  }
  return date;
}

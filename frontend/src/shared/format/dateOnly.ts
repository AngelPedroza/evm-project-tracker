const DATE_ONLY_SEPARATOR = '-';
const YEAR_DIGITS = 4;
const MONTH_AND_DAY_DIGITS = 2;
const PAD_CHARACTER = '0';

export type DateOnlyParts = {
  year: number;
  /** 1 to 12. */
  month: number;
  day: number;
};

/** Reads the API's `YYYY-MM-DD` text as plain numbers, without any time zone. */
export function parseDateOnly(date: string): DateOnlyParts {
  const [year, month, day] = date.split(DATE_ONLY_SEPARATOR).map(Number);
  return { year, month, day };
}

/** Writes a date as the API's `YYYY-MM-DD` text. */
export function toDateOnly({ year, month, day }: DateOnlyParts): string {
  return [
    String(year).padStart(YEAR_DIGITS, PAD_CHARACTER),
    String(month).padStart(MONTH_AND_DAY_DIGITS, PAD_CHARACTER),
    String(day).padStart(MONTH_AND_DAY_DIGITS, PAD_CHARACTER),
  ].join(DATE_ONLY_SEPARATOR);
}

/** Day of the week, 0 for Sunday. Counted in UTC so the device time zone cannot move the day. */
export function weekdayOf(date: string): number {
  const { year, month, day } = parseDateOnly(date);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

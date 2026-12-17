import { z } from 'zod';

const DATE_ONLY_FORMAT_MESSAGE = 'must be a real date in YYYY-MM-DD format';
const DATE_ONLY_LENGTH = 'YYYY-MM-DD'.length;

// `z.iso.date()` accepts only real calendar dates written as YYYY-MM-DD, and
// JavaScript reads a date-only ISO text as midnight UTC.
export const dateOnlySchema = z.iso
  .date(DATE_ONLY_FORMAT_MESSAGE)
  .transform((text) => new Date(text));

export function formatDateOnly(date: Date): string {
  return date.toISOString().slice(0, DATE_ONLY_LENGTH);
}

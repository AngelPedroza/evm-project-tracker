/**
 * The cutoff date of an evaluation is the whole current day: the time of day
 * of `now` is dropped and the result is UTC midnight of that day.
 */
export function cutoffDate(now: Date): Date {
  return new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
}

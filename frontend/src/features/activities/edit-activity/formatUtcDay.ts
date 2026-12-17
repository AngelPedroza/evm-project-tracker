import type { DateTime } from '@/shared/api/types';
import { toDateOnly } from '@/shared/format/dateOnly';
import { formatDateOnly } from '@/shared/format/formatDateOnly';

/** `2026-12-14T15:30:00.000Z` → `14 dic 2026`, in UTC: the same day the API uses as today. */
export function formatUtcDay(dateTime: DateTime): string {
  const date = new Date(dateTime);
  return formatDateOnly(
    toDateOnly({
      year: date.getUTCFullYear(),
      month: date.getUTCMonth() + 1,
      day: date.getUTCDate(),
    }),
  );
}

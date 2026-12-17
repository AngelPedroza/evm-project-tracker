import type { DateTime } from '@/shared/api/types';
import { toDateOnly } from '@/shared/format/dateOnly';
import { formatDateOnly } from '@/shared/format/formatDateOnly';

/** `2026-12-14T15:30:00.000Z` → `14 dic 2026`, as the day falls on the phone's clock. */
export function formatLocalDay(dateTime: DateTime): string {
  const date = new Date(dateTime);
  return formatDateOnly(
    toDateOnly({ year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() }),
  );
}

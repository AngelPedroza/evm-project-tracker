import { parseDateOnly, weekdayOf } from '@/shared/format/dateOnly';
import {
  MONTH_ABBREVIATIONS,
  MONTH_NAMES,
  WEEKDAY_ABBREVIATIONS,
} from '@/shared/format/spanishDateNames';

/** `2026-12-16` → `16 dic 2026`. */
export function formatDateOnly(date: string): string {
  const { year, month, day } = parseDateOnly(date);
  return `${day} ${MONTH_ABBREVIATIONS[month - 1]} ${year}`;
}

/** `2026-12-16` → `mié, 16 dic 2026`. */
export function formatDateWithWeekday(date: string): string {
  return `${WEEKDAY_ABBREVIATIONS[weekdayOf(date)]}, ${formatDateOnly(date)}`;
}

/** `2026-12-16` → `diciembre de 2026`. */
export function formatMonthAndYear(date: string): string {
  const { year, month } = parseDateOnly(date);
  return `${MONTH_NAMES[month - 1]} de ${year}`;
}

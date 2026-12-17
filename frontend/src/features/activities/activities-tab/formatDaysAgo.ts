const TODAY = 0;
const YESTERDAY = 1;
const TODAY_TEXT = 'hoy';
const YESTERDAY_TEXT = 'ayer';

/** Receives the whole days the API counts since the last progress update. */
export function formatDaysAgo(days: number): string {
  if (days === TODAY) {
    return TODAY_TEXT;
  }
  if (days === YESTERDAY) {
    return YESTERDAY_TEXT;
  }
  return `hace ${days} días`;
}

export function isToday(days: number): boolean {
  return days === TODAY;
}

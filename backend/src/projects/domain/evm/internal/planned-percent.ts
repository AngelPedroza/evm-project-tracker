import { safeDivide } from './safe-divide.js';

export const MIN_PERCENT = 0;
export const MAX_PERCENT = 100;

/**
 * Share of the schedule that should be done at a given date, from 0 to 100.
 * It grows linearly between the start date and the end date.
 */
export function plannedPercent(
  startDate: Date,
  endDate: Date,
  at: Date,
): number {
  const elapsedTime = at.getTime() - startDate.getTime();
  const plannedTime = endDate.getTime() - startDate.getTime();
  const elapsedRatio = safeDivide(elapsedTime, plannedTime);

  if (elapsedRatio === null) {
    return MIN_PERCENT;
  }

  return clampPercent(elapsedRatio * MAX_PERCENT);
}

function clampPercent(percent: number): number {
  return Math.min(Math.max(percent, MIN_PERCENT), MAX_PERCENT);
}

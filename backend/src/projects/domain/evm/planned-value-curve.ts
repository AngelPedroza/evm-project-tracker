import { percentageOf } from './internal/base-values.js';
import { MAX_PERCENT, plannedPercent } from './internal/planned-percent.js';
import { safeDivide } from './internal/safe-divide.js';

const MILLISECONDS_PER_DAY = 86_400_000;
const NO_VALUE = 0;

export interface PlannedActivity {
  bac: number;
  startDate: Date;
  endDate: Date;
}

export interface PlannedValuePoint {
  date: Date;
  pv: number;
  percentOfBac: number | null;
}

export interface PlannedValueCurve {
  bac: number;
  points: PlannedValuePoint[];
}

/**
 * Cumulative planned value of a project, one point per day from its start
 * date to its end date, with the project BAC the points are measured against.
 * It depends only on the budget and the dates of the activities, never on
 * their progress or on the current date. Without activities there are no points.
 */
export function plannedValueCurve(
  activities: PlannedActivity[],
  projectStart: Date,
  projectEnd: Date,
): PlannedValueCurve {
  const bac = activities.reduce(
    (total, activity) => total + activity.bac,
    NO_VALUE,
  );

  if (activities.length === 0) {
    return { bac, points: [] };
  }

  const points = daysBetween(projectStart, projectEnd).map((date) => {
    const pv = plannedValueAt(activities, date);
    const shareOfBac = safeDivide(pv, bac);

    return {
      date,
      pv,
      percentOfBac: shareOfBac === null ? null : shareOfBac * MAX_PERCENT,
    };
  });

  return { bac, points };
}

function plannedValueAt(activities: PlannedActivity[], date: Date): number {
  return activities.reduce((total, activity) => {
    const planned = plannedPercent(activity.startDate, activity.endDate, date);

    return total + percentageOf(planned, activity.bac);
  }, NO_VALUE);
}

function daysBetween(firstDay: Date, lastDay: Date): Date[] {
  const days: Date[] = [];

  for (
    let time = firstDay.getTime();
    time <= lastDay.getTime();
    time += MILLISECONDS_PER_DAY
  ) {
    days.push(new Date(time));
  }

  return days;
}

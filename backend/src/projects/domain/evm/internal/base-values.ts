import { MAX_PERCENT, plannedPercent } from './planned-percent.js';

export interface ActivityProgress {
  bac: number;
  startDate: Date;
  endDate: Date;
  percentComplete: number;
  actualCost: number;
}

export interface BaseValues {
  bac: number;
  pv: number;
  ev: number;
  ac: number;
}

/** Budget, planned value, earned value and actual cost of one activity. */
export function baseValues(
  activity: ActivityProgress,
  cutoff: Date,
): BaseValues {
  const planned = plannedPercent(activity.startDate, activity.endDate, cutoff);

  return {
    bac: activity.bac,
    pv: percentageOf(planned, activity.bac),
    ev: percentageOf(activity.percentComplete, activity.bac),
    ac: activity.actualCost,
  };
}

/** Applies a percentage on a 0 to 100 scale to an amount. */
export function percentageOf(percent: number, amount: number): number {
  return (percent * amount) / MAX_PERCENT;
}

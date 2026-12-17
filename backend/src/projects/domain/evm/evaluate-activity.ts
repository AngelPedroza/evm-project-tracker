import { baseValues, type BaseValues } from './internal/base-values.js';
import {
  deriveMetrics,
  type DerivedMetrics,
} from './internal/derive-metrics.js';
import {
  interpretCost,
  interpretSchedule,
  type CostInterpretation,
  type ScheduleInterpretation,
} from './internal/interpret.js';
import { percentOfBac, type PercentOfBac } from './internal/percent-of-bac.js';
import { plannedPercent } from './internal/planned-percent.js';
import { safeDivide } from './internal/safe-divide.js';

const MILLISECONDS_PER_DAY = 86_400_000;
const NO_DAYS = 0;

export type { CostInterpretation, PercentOfBac, ScheduleInterpretation };

export type Metrics = BaseValues & DerivedMetrics;

export interface Status {
  cost: CostInterpretation;
  schedule: ScheduleInterpretation;
}

export interface ActivityInput {
  id: string;
  name: string;
  bac: number;
  startDate: Date;
  endDate: Date;
  percentComplete: number;
  actualCost: number;
  lastUpdateId: string;
  lastUpdatedAt: Date;
}

export interface ActivityEvaluation extends ActivityInput {
  plannedPercent: number;
  plannedPercentAtLastUpdate: number;
  daysSinceLastUpdate: number;
  metrics: Metrics;
  percentOfBac: PercentOfBac;
  status: Status;
}

/**
 * Every calculated value of one activity at the cutoff date. The date of the
 * last progress update counts as a whole day: its time of day is ignored.
 */
export function evaluateActivity(
  activity: ActivityInput,
  cutoff: Date,
): ActivityEvaluation {
  const metrics = evaluateMetrics(baseValues(activity, cutoff));
  const lastUpdateDay = startOfUtcDay(activity.lastUpdatedAt);

  return {
    ...activity,
    plannedPercent: plannedPercent(
      activity.startDate,
      activity.endDate,
      cutoff,
    ),
    plannedPercentAtLastUpdate: plannedPercent(
      activity.startDate,
      activity.endDate,
      lastUpdateDay,
    ),
    daysSinceLastUpdate: wholeDaysBetween(lastUpdateDay, startOfUtcDay(cutoff)),
    metrics,
    percentOfBac: percentOfBac(metrics),
    status: interpretStatus(metrics),
  };
}

/** Completes a set of base values with the metrics derived from them. */
export function evaluateMetrics(base: BaseValues): Metrics {
  return { ...base, ...deriveMetrics(base) };
}

export function interpretStatus(metrics: Metrics): Status {
  return {
    cost: interpretCost(metrics.cpi),
    schedule: interpretSchedule(metrics.spi),
  };
}

function startOfUtcDay(date: Date): Date {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
}

function wholeDaysBetween(earlierDay: Date, laterDay: Date): number {
  const elapsedTime = laterDay.getTime() - earlierDay.getTime();
  const elapsedDays = safeDivide(elapsedTime, MILLISECONDS_PER_DAY) ?? NO_DAYS;

  return Math.max(Math.round(elapsedDays), NO_DAYS);
}

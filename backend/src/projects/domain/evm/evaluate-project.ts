import {
  evaluateActivity,
  evaluateMetrics,
  interpretStatus,
  type ActivityEvaluation,
  type ActivityInput,
  type Metrics,
  type Status,
} from './evaluate-activity.js';
import type { BaseValues } from './internal/base-values.js';
import { MAX_PERCENT } from './internal/planned-percent.js';
import { safeDivide } from './internal/safe-divide.js';

const NO_VALUE = 0;

export interface PercentOfBac {
  pv: number | null;
  ev: number | null;
  ac: number | null;
}

export interface ProjectEvaluation {
  metrics: Metrics;
  percentOfBac: PercentOfBac;
  status: Status;
  activities: ActivityEvaluation[];
}

/**
 * Single entry point of the EVM calculation. The project adds up the budget,
 * planned value, earned value and actual cost of its activities and derives
 * every other metric from those sums: it never averages indexes.
 */
export function evaluateProject(
  activities: ActivityInput[],
  cutoff: Date,
): ProjectEvaluation {
  const evaluations = activities.map((activity) =>
    evaluateActivity(activity, cutoff),
  );
  const metrics = evaluateMetrics(sumBaseValues(evaluations));

  return {
    metrics,
    percentOfBac: {
      pv: shareOfBac(metrics.pv, metrics.bac),
      ev: shareOfBac(metrics.ev, metrics.bac),
      ac: shareOfBac(metrics.ac, metrics.bac),
    },
    status: interpretStatus(metrics),
    activities: evaluations,
  };
}

function sumBaseValues(evaluations: ActivityEvaluation[]): BaseValues {
  return evaluations.reduce<BaseValues>(
    (totals, { metrics }) => ({
      bac: totals.bac + metrics.bac,
      pv: totals.pv + metrics.pv,
      ev: totals.ev + metrics.ev,
      ac: totals.ac + metrics.ac,
    }),
    { bac: NO_VALUE, pv: NO_VALUE, ev: NO_VALUE, ac: NO_VALUE },
  );
}

function shareOfBac(value: number, bac: number): number | null {
  const share = safeDivide(value, bac);

  return share === null ? null : share * MAX_PERCENT;
}

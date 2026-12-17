import type { BaseValues } from './base-values.js';
import { MAX_PERCENT } from './planned-percent.js';
import { safeDivide } from './safe-divide.js';

export interface PercentOfBac {
  pv: number | null;
  ev: number | null;
  ac: number | null;
}

/**
 * Planned value, earned value and actual cost as a percentage of the budget,
 * on a 0 to 100 scale. Every value is `null` when the budget is 0.
 */
export function percentOfBac(base: BaseValues): PercentOfBac {
  return {
    pv: shareOfBac(base.pv, base.bac),
    ev: shareOfBac(base.ev, base.bac),
    ac: shareOfBac(base.ac, base.bac),
  };
}

function shareOfBac(value: number, bac: number): number | null {
  const share = safeDivide(value, bac);

  return share === null ? null : share * MAX_PERCENT;
}

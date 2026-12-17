import type { BaseValues } from './base-values.js';
import { safeDivide } from './safe-divide.js';

export interface DerivedMetrics {
  cv: number;
  sv: number;
  cpi: number | null;
  spi: number | null;
  eac: number | null;
  vac: number | null;
}

/**
 * Variances, indexes and forecasts of a set of base values. It works the same
 * for one activity and for the sums of a project. A metric that is not
 * available is `null`, and so are the metrics that depend on it.
 */
export function deriveMetrics(base: BaseValues): DerivedMetrics {
  const cpi = safeDivide(base.ev, base.ac);
  const eac = safeDivide(base.bac, cpi);

  return {
    cv: base.ev - base.ac,
    sv: base.ev - base.pv,
    cpi,
    spi: safeDivide(base.ev, base.pv),
    eac,
    vac: eac === null ? null : base.bac - eac,
  };
}

import type { Metrics, Status } from '../../../domain/evm/evaluate-activity.js';

/** `Metrics` of the contract: the same shape for an activity and a project. */
export interface MetricsResponse {
  bac: number;
  pv: number;
  ev: number;
  ac: number;
  cv: number;
  sv: number;
  cpi: number | null;
  spi: number | null;
  eac: number | null;
  vac: number | null;
}

export function presentMetrics(metrics: Metrics): MetricsResponse {
  return {
    bac: metrics.bac,
    pv: metrics.pv,
    ev: metrics.ev,
    ac: metrics.ac,
    cv: metrics.cv,
    sv: metrics.sv,
    cpi: metrics.cpi,
    spi: metrics.spi,
    eac: metrics.eac,
    vac: metrics.vac,
  };
}

/** `Status` of the contract: the interpretation of CPI and SPI. */
export function presentStatus(status: Status): Status {
  return { cost: status.cost, schedule: status.schedule };
}

import { deriveMetrics } from './derive-metrics.js';

const DECIMALS = 4;

describe('deriveMetrics', () => {
  it('derives every metric when all of them are available', () => {
    const metrics = deriveMetrics({ bac: 10000, pv: 5000, ev: 4000, ac: 6000 });

    expect(metrics.cv).toBe(-2000);
    expect(metrics.sv).toBe(-1000);
    expect(metrics.cpi).toBeCloseTo(0.6667, DECIMALS);
    expect(metrics.spi).toBeCloseTo(0.8, DECIMALS);
    expect(metrics.eac).toBeCloseTo(15000, DECIMALS);
    expect(metrics.vac).toBeCloseTo(-5000, DECIMALS);
  });

  it('returns null indexes and forecasts when AC and EV are 0', () => {
    const metrics = deriveMetrics({ bac: 4000, pv: 0, ev: 0, ac: 0 });

    expect(metrics).toEqual({
      cv: 0,
      sv: 0,
      cpi: null,
      spi: null,
      eac: null,
      vac: null,
    });
  });

  it('keeps the indexes at 0 and the forecasts null when EV is 0 and AC is not', () => {
    const metrics = deriveMetrics({ bac: 8000, pv: 1600, ev: 0, ac: 500 });

    expect(metrics.cpi).toBe(0);
    expect(metrics.spi).toBe(0);
    expect(metrics.eac).toBeNull();
    expect(metrics.vac).toBeNull();
  });
});

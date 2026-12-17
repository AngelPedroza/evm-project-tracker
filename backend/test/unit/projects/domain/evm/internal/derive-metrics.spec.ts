import { deriveMetrics } from '../../../../../../src/projects/domain/evm/internal/derive-metrics.js';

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

  // One test per row of the "Situaciones borde" table in README.md, in the
  // same order. The last row, a project without activities, is tested in
  // evaluate-project.spec.ts.
  describe('README edge cases ("Situaciones borde")', () => {
    it('AC = 0 and EV = 0: the activity has not started', () => {
      const metrics = deriveMetrics({ bac: 4000, pv: 1000, ev: 0, ac: 0 });

      expect(metrics).toEqual({
        cv: 0,
        sv: -1000,
        cpi: null,
        spi: 0,
        eac: null,
        vac: null,
      });
    });

    it('AC = 0 and EV > 0: there is progress with no recorded cost', () => {
      const metrics = deriveMetrics({ bac: 10000, pv: 5000, ev: 4000, ac: 0 });

      expect(metrics).toEqual({
        cv: 4000,
        sv: -1000,
        cpi: null,
        spi: 0.8,
        eac: null,
        vac: null,
      });
    });

    it('EV = 0 and AC > 0: money was spent with no progress', () => {
      const metrics = deriveMetrics({ bac: 8000, pv: 1600, ev: 0, ac: 500 });

      expect(metrics).toEqual({
        cv: -500,
        sv: -1600,
        cpi: 0,
        spi: 0,
        eac: null,
        vac: null,
      });
    });

    it('PV = 0 and EV = 0: it was not due to start and it did not', () => {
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

    it('PV = 0 and EV > 0: it started earlier than planned', () => {
      const metrics = deriveMetrics({ bac: 10000, pv: 0, ev: 1000, ac: 500 });

      expect(metrics).toEqual({
        cv: 500,
        sv: 1000,
        cpi: 2,
        spi: null,
        eac: 5000,
        vac: 5000,
      });
    });
  });
});

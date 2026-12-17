import { evaluateProject } from '../../../../../src/projects/domain/evm/evaluate-project.js';
import { ACTIVITIES, CUTOFF } from '../../../support/evaluation.fixture.js';

const DECIMALS = 4;
const AVERAGE_OF_ACTIVITY_CPIS = 0.5926;

describe('evaluateProject', () => {
  it('derives the project metrics from the sums of its activities', () => {
    const { metrics, percentOfBac, status } = evaluateProject(
      ACTIVITIES,
      CUTOFF,
    );

    expect(metrics.bac).toBe(24000);
    expect(metrics.pv).toBeCloseTo(8600, DECIMALS);
    expect(metrics.ev).toBe(6000);
    expect(metrics.ac).toBe(8300);
    expect(metrics.cv).toBe(-2300);
    expect(metrics.sv).toBeCloseTo(-2600, DECIMALS);
    expect(metrics.cpi).toBeCloseTo(0.7229, DECIMALS);
    expect(metrics.spi).toBeCloseTo(0.6977, DECIMALS);
    expect(metrics.eac).toBeCloseTo(33200, DECIMALS);
    expect(metrics.vac).toBeCloseTo(-9200, DECIMALS);
    expect(percentOfBac.pv).toBeCloseTo(35.8333, DECIMALS);
    expect(percentOfBac.ev).toBe(25);
    expect(percentOfBac.ac).toBeCloseTo(34.5833, DECIMALS);
    expect(status).toEqual({ cost: 'OVER_BUDGET', schedule: 'BEHIND' });
  });

  it('does not average the indexes of the activities', () => {
    const { metrics, activities } = evaluateProject(ACTIVITIES, CUTOFF);
    const activityCpis = activities.map((activity) => activity.metrics.cpi);

    expect(activityCpis[0]).toBeCloseTo(1.1111, DECIMALS);
    expect(activityCpis[1]).toBeCloseTo(0.6667, DECIMALS);
    expect(activityCpis[2]).toBe(0);
    expect(activityCpis[3]).toBeNull();
    expect(metrics.cpi).not.toBeCloseTo(AVERAGE_OF_ACTIVITY_CPIS, DECIMALS);
  });

  // The last row of the "Situaciones borde" table in README.md. The other
  // rows are tested in internal/derive-metrics.spec.ts.
  describe('README edge cases ("Situaciones borde")', () => {
    it('project without activities: there is no data', () => {
      const evaluation = evaluateProject([], CUTOFF);

      expect(evaluation).toEqual({
        metrics: {
          bac: 0,
          pv: 0,
          ev: 0,
          ac: 0,
          cv: 0,
          sv: 0,
          cpi: null,
          spi: null,
          eac: null,
          vac: null,
        },
        percentOfBac: { pv: null, ev: null, ac: null },
        status: { cost: 'NOT_AVAILABLE', schedule: 'NOT_AVAILABLE' },
        activities: [],
      });
    });
  });
});

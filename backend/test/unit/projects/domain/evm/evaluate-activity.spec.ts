import { evaluateActivity } from '../../../../../src/projects/domain/evm/evaluate-activity.js';
import { API_ACTIVITY, CUTOFF } from '../../../support/evaluation.fixture.js';

const DECIMALS = 4;

describe('evaluateActivity', () => {
  it('evaluates an activity that is over budget and behind schedule', () => {
    const evaluation = evaluateActivity(API_ACTIVITY, CUTOFF);

    expect(evaluation.plannedPercent).toBe(50);
    expect(evaluation.plannedPercentAtLastUpdate).toBeCloseTo(
      46.6667,
      DECIMALS,
    );
    expect(evaluation.daysSinceLastUpdate).toBe(2);
    expect(evaluation.metrics.bac).toBe(10000);
    expect(evaluation.metrics.pv).toBe(5000);
    expect(evaluation.metrics.ev).toBe(4000);
    expect(evaluation.metrics.ac).toBe(6000);
    expect(evaluation.metrics.cv).toBe(-2000);
    expect(evaluation.metrics.sv).toBe(-1000);
    expect(evaluation.metrics.cpi).toBeCloseTo(0.6667, DECIMALS);
    expect(evaluation.metrics.spi).toBe(0.8);
    expect(evaluation.metrics.eac).toBeCloseTo(15000, DECIMALS);
    expect(evaluation.metrics.vac).toBeCloseTo(-5000, DECIMALS);
    expect(evaluation.percentOfBac).toEqual({ pv: 50, ev: 40, ac: 60 });
    expect(evaluation.status).toEqual({
      cost: 'OVER_BUDGET',
      schedule: 'BEHIND',
    });
  });
});

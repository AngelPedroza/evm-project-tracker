import { plannedValueCurve } from '../../../../../src/projects/domain/evm/planned-value-curve.js';

const DECIMALS = 2;
const PROJECT_START = new Date('2026-11-01');
const PROJECT_END = new Date('2027-01-30');
const CUTOFF_TIME = new Date('2026-12-16').getTime();
const ACTIVITIES = [
  {
    bac: 2000,
    startDate: new Date('2026-11-02'),
    endDate: new Date('2026-11-30'),
  },
  {
    bac: 10000,
    startDate: new Date('2026-11-16'),
    endDate: new Date('2027-01-15'),
  },
  {
    bac: 8000,
    startDate: new Date('2026-12-07'),
    endDate: new Date('2027-01-21'),
  },
  {
    bac: 4000,
    startDate: new Date('2027-01-04'),
    endDate: new Date('2027-01-30'),
  },
];

describe('plannedValueCurve', () => {
  it('returns one point per day with the cumulative planned value', () => {
    const { bac, points } = plannedValueCurve(
      ACTIVITIES,
      PROJECT_START,
      PROJECT_END,
    );
    const cutoffPoint = points.find(
      (point) => point.date.getTime() === CUTOFF_TIME,
    );
    const lastPoint = points[points.length - 1];

    expect(bac).toBe(24000);
    expect(points).toHaveLength(91);
    expect(points[0].pv).toBe(0);
    expect(cutoffPoint?.pv).toBeCloseTo(8600, DECIMALS);
    expect(cutoffPoint?.percentOfBac).toBeCloseTo(35.83, DECIMALS);
    expect(lastPoint.pv).toBeCloseTo(24000, DECIMALS);
    expect(lastPoint.percentOfBac).toBeCloseTo(100, DECIMALS);
  });
});

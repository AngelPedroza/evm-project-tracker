import { baseValues } from '../../../../../../src/projects/domain/evm/internal/base-values.js';

const DECIMALS = 2;
const CUTOFF = new Date('2026-12-16');

describe('baseValues', () => {
  it('calculates PV and EV of an activity in progress', () => {
    const values = baseValues(
      {
        bac: 10000,
        startDate: new Date('2026-11-16'),
        endDate: new Date('2027-01-15'),
        percentComplete: 40,
        actualCost: 6000,
      },
      CUTOFF,
    );

    expect(values.bac).toBe(10000);
    expect(values.pv).toBeCloseTo(5000, DECIMALS);
    expect(values.ev).toBeCloseTo(4000, DECIMALS);
    expect(values.ac).toBe(6000);
  });

  it('calculates an EV of 0 when there is cost but no progress', () => {
    const values = baseValues(
      {
        bac: 8000,
        startDate: new Date('2026-12-07'),
        endDate: new Date('2027-01-21'),
        percentComplete: 0,
        actualCost: 500,
      },
      CUTOFF,
    );

    expect(values.bac).toBe(8000);
    expect(values.pv).toBeCloseTo(1600, DECIMALS);
    expect(values.ev).toBe(0);
    expect(values.ac).toBe(500);
  });
});

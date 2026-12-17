import { plannedPercent } from '../../../../../../src/projects/domain/evm/internal/planned-percent.js';

const DECIMALS = 2;
const START_DATE = new Date('2026-11-16');
const END_DATE = new Date('2027-01-15');

describe('plannedPercent', () => {
  it('is 50 at the middle of the activity', () => {
    const percent = plannedPercent(
      START_DATE,
      END_DATE,
      new Date('2026-12-16'),
    );

    expect(percent).toBeCloseTo(50, DECIMALS);
  });

  it('is proportional to the days elapsed', () => {
    const percent = plannedPercent(
      START_DATE,
      END_DATE,
      new Date('2026-12-14'),
    );

    expect(percent).toBeCloseTo(46.67, DECIMALS);
  });

  it('is 0 before the start date', () => {
    expect(plannedPercent(START_DATE, END_DATE, new Date('2026-11-01'))).toBe(
      0,
    );
  });

  it('is 100 after the end date', () => {
    expect(plannedPercent(START_DATE, END_DATE, new Date('2027-01-30'))).toBe(
      100,
    );
  });
});

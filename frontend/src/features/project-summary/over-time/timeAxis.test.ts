import type { PlannedValuePoint } from '@/shared/api/types';

import { findCutoffIndex, pickAxisLabels } from './timeAxis';

const fivePoints: PlannedValuePoint[] = [
  { date: '2026-11-28', pv: 0, percentOfBac: 0 },
  { date: '2026-11-29', pv: 250, percentOfBac: 25 },
  { date: '2026-11-30', pv: 500, percentOfBac: 50 },
  { date: '2026-12-01', pv: 750, percentOfBac: 75 },
  { date: '2026-12-02', pv: 1000, percentOfBac: 100 },
];
const POINT_SPACING = 50;

describe('findCutoffIndex', () => {
  it('finds the point of the cutoff date', () => {
    expect(findCutoffIndex(fivePoints, '2026-11-30')).toBe(2);
  });

  it('puts a cutoff outside the project on the nearest end', () => {
    expect(findCutoffIndex(fivePoints, '2026-10-01')).toBe(0);
    expect(findCutoffIndex(fivePoints, '2027-01-15')).toBe(4);
  });
});

describe('pickAxisLabels', () => {
  it('labels the first date, the cutoff and the last date', () => {
    expect(pickAxisLabels(fivePoints, 2, POINT_SPACING)).toEqual([
      { index: 0, text: '28 nov', alignment: 'start' },
      { index: 4, text: '2 dic', alignment: 'end' },
      { index: 2, text: 'Hoy', alignment: 'center' },
    ]);
  });

  it('leaves out a date that would touch "Hoy"', () => {
    expect(pickAxisLabels(fivePoints, 1, POINT_SPACING)).toEqual([
      { index: 4, text: '2 dic', alignment: 'end' },
      { index: 1, text: 'Hoy', alignment: 'center' },
    ]);
  });
});

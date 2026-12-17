import { sampleProjectDetail } from '@/shared/api/sampleData';

import { buildSegments } from './barSegments';

const { activities } = sampleProjectDetail;

describe('buildSegments', () => {
  it('gives every activity with value its numbered segment and leaves out the ones in 0', () => {
    const segments = buildSegments(activities, 'pv');

    expect(segments.map(({ number, value }) => ({ number, value }))).toEqual([
      { number: 1, value: 2000 },
      { number: 2, value: 5000 },
      { number: 3, value: 1600 },
    ]);
  });

  it('keeps the number and colour of an activity when others have no segment', () => {
    const plannedSegments = buildSegments(activities, 'pv');
    const earnedSegments = buildSegments(activities, 'ev');

    expect(earnedSegments.map(({ number, value }) => ({ number, value }))).toEqual([
      { number: 1, value: 2000 },
      { number: 2, value: 4000 },
    ]);
    expect(earnedSegments[1].color).toEqual(plannedSegments[1].color);
  });
});

import { sampleProjectDetail } from '@/shared/api/sampleData';
import type { Activity, Status } from '@/shared/api/types';

import { sortActivities } from './sortActivities';

const [baseActivity] = sampleProjectDetail.activities;

function activityWith(id: string, status: Status, daysSinceProgressUpdate: number): Activity {
  return { ...baseActivity, id, status, daysSinceProgressUpdate };
}

function idsOf(activities: Activity[]): string[] {
  return activities.map((activity) => activity.id);
}

describe('sortActivities', () => {
  it('puts an over budget activity before a healthy one, even if the healthy one is older', () => {
    const healthy = activityWith('healthy', { cost: 'UNDER_BUDGET', schedule: 'AHEAD' }, 20);
    const overBudget = activityWith(
      'over-budget',
      { cost: 'OVER_BUDGET', schedule: 'ON_SCHEDULE' },
      1,
    );

    expect(idsOf(sortActivities([healthy, overBudget]))).toEqual(['over-budget', 'healthy']);
  });

  it('puts first, between two with problems, the one with more days since its update', () => {
    const updatedTwoDaysAgo = activityWith(
      'two-days',
      { cost: 'OVER_BUDGET', schedule: 'BEHIND' },
      2,
    );
    const updatedNineDaysAgo = activityWith(
      'nine-days',
      { cost: 'NOT_AVAILABLE', schedule: 'BEHIND' },
      9,
    );

    expect(idsOf(sortActivities([updatedTwoDaysAgo, updatedNineDaysAgo]))).toEqual([
      'nine-days',
      'two-days',
    ]);
  });
});

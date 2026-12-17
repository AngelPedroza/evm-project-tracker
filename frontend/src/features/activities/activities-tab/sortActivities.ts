import type { Activity } from '@/shared/api/types';

import { activityHealth } from './activityHealth';
import type { ActivityHealth } from './activityHealth';

const HEALTH_ORDER: Record<ActivityHealth, number> = {
  problem: 0,
  noData: 1,
  healthy: 2,
};

/**
 * Activities that ask for attention first: with problems, then without data,
 * then healthy. Inside each group, the one longest without an update goes first.
 */
export function sortActivities(activities: readonly Activity[]): Activity[] {
  return [...activities].sort(
    (first, second) =>
      HEALTH_ORDER[activityHealth(first.status)] - HEALTH_ORDER[activityHealth(second.status)] ||
      second.daysSinceProgressUpdate - first.daysSinceProgressUpdate,
  );
}

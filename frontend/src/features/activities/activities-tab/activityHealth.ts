import type { Status } from '@/shared/api/types';

/**
 * How much attention an activity asks for, read only from the statuses the API
 * returns. It decides the order of the selector and the mark next to each name.
 */
export type ActivityHealth = 'problem' | 'noData' | 'healthy';

export function activityHealth({ cost, schedule }: Status): ActivityHealth {
  if (cost === 'OVER_BUDGET' || schedule === 'BEHIND') {
    return 'problem';
  }
  if (cost === 'NOT_AVAILABLE' && schedule === 'NOT_AVAILABLE') {
    return 'noData';
  }
  return 'healthy';
}

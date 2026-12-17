import type { StatusTone } from '@/shared/ui/statusTone';

import type { ActivityHealth } from './activityHealth';

const HEALTH_TONES: Record<ActivityHealth, StatusTone> = {
  problem: 'bad',
  noData: 'notAvailable',
  healthy: 'good',
};

export function healthTone(health: ActivityHealth): StatusTone {
  return HEALTH_TONES[health];
}

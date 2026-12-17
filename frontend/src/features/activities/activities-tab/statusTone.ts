import type { CostStatus, ScheduleStatus } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';

import type { ActivityHealth } from './activityHealth';

export type StatusTone = 'good' | 'bad' | 'notAvailable';

type ToneStyle = { icon: string; markColor: string; textColor: string };

/** Same marks as `StatusBadge`: a status always shows an icon and text, never color alone. */
export const TONE_STYLES: Record<StatusTone, ToneStyle> = {
  good: { icon: '▲', markColor: colors.statusGood, textColor: colors.statusGoodText },
  bad: { icon: '▼', markColor: colors.statusBad, textColor: colors.statusBadText },
  notAvailable: {
    icon: '–',
    markColor: colors.statusNotAvailable,
    textColor: colors.statusNotAvailableText,
  },
};

const INDICATOR_TONES: Record<CostStatus | ScheduleStatus, StatusTone> = {
  UNDER_BUDGET: 'good',
  ON_BUDGET: 'good',
  OVER_BUDGET: 'bad',
  AHEAD: 'good',
  ON_SCHEDULE: 'good',
  BEHIND: 'bad',
  NOT_AVAILABLE: 'notAvailable',
};

const HEALTH_TONES: Record<ActivityHealth, StatusTone> = {
  problem: 'bad',
  noData: 'notAvailable',
  healthy: 'good',
};

export function indicatorTone(status: CostStatus | ScheduleStatus): StatusTone {
  return INDICATOR_TONES[status];
}

export function healthTone(health: ActivityHealth): StatusTone {
  return HEALTH_TONES[health];
}

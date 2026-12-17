import type { CostStatus, ScheduleStatus } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';

/** How a status is drawn. It always shows an icon and text, never color alone. */
export type StatusTone = 'good' | 'bad' | 'notAvailable';

/** The interpretation the API returns for a CPI or an SPI. */
export type IndicatorStatus = CostStatus | ScheduleStatus;

type ToneStyle = { icon: string; markColor: string; textColor: string };

export const TONE_STYLES: Record<StatusTone, ToneStyle> = {
  good: { icon: '▲', markColor: colors.statusGood, textColor: colors.statusGoodText },
  bad: { icon: '▼', markColor: colors.statusBad, textColor: colors.statusBadText },
  notAvailable: {
    icon: '–',
    markColor: colors.statusNotAvailable,
    textColor: colors.statusNotAvailableText,
  },
};

const TONE_BY_STATUS: Record<IndicatorStatus, StatusTone> = {
  UNDER_BUDGET: 'good',
  ON_BUDGET: 'good',
  OVER_BUDGET: 'bad',
  AHEAD: 'good',
  ON_SCHEDULE: 'good',
  BEHIND: 'bad',
  NOT_AVAILABLE: 'notAvailable',
};

export function indicatorTone(status: IndicatorStatus): StatusTone {
  return TONE_BY_STATUS[status];
}

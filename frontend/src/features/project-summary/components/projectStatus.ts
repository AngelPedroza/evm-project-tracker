import type { CostStatus, ScheduleStatus, Status } from '@/shared/api/types';
import { colors } from '@/shared/theme/colors';

/**
 * How the summary presents the `status` the API returns. Nothing here looks at
 * CPI or SPI: the interpretation always comes from the API.
 */

type StatusTone = 'good' | 'bad' | 'notAvailable';

type IndicatorStatus = CostStatus | ScheduleStatus;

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

const COST_TEXT: Record<CostStatus, string> = {
  UNDER_BUDGET: 'Bajo presupuesto',
  ON_BUDGET: 'En presupuesto',
  OVER_BUDGET: 'Sobre presupuesto',
  NOT_AVAILABLE: 'Sin datos de costo',
};

const SCHEDULE_TEXT: Record<ScheduleStatus, string> = {
  AHEAD: 'adelantado',
  ON_SCHEDULE: 'según el plan',
  BEHIND: 'atrasado',
  NOT_AVAILABLE: 'sin datos de cronograma',
};

const NO_DATA_TEXT = 'Sin datos';
const TEXT_JOINER = ' y ';

export function indicatorTone(status: IndicatorStatus): StatusTone {
  return TONE_BY_STATUS[status];
}

/** Bad when cost or schedule is bad; not available when either has no data; good otherwise. */
export function projectTone({ cost, schedule }: Status): StatusTone {
  const tones = [indicatorTone(cost), indicatorTone(schedule)];

  if (tones.includes('bad')) {
    return 'bad';
  }
  if (tones.includes('notAvailable')) {
    return 'notAvailable';
  }
  return 'good';
}

/** One line for the whole project, for example "Sobre presupuesto y atrasado". */
export function projectStatusText({ cost, schedule }: Status): string {
  if (indicatorTone(cost) === 'notAvailable' && indicatorTone(schedule) === 'notAvailable') {
    return NO_DATA_TEXT;
  }
  return `${COST_TEXT[cost]}${TEXT_JOINER}${SCHEDULE_TEXT[schedule]}`;
}

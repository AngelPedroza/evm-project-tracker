import type { CostStatus, ScheduleStatus, Status } from '@/shared/api/types';
import { indicatorTone, type StatusTone } from '@/shared/ui/statusTone';

/**
 * How the summary presents the `status` the API returns. Nothing here looks at
 * CPI or SPI: the interpretation always comes from the API.
 */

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

import type { CostStatus, ScheduleStatus, Status } from '@/shared/api/types';

import { activityHealth } from './activityHealth';

const NOT_STARTED_TEXT = 'Aún no empieza';

const COST_TEXT: Record<CostStatus, string> = {
  UNDER_BUDGET: 'Bajo presupuesto',
  ON_BUDGET: 'En presupuesto',
  OVER_BUDGET: 'Sobre presupuesto',
  NOT_AVAILABLE: 'Sin datos',
};

/** Written to follow "actividad", which is feminine in Spanish. */
const SCHEDULE_TEXT: Record<ScheduleStatus, string> = {
  AHEAD: 'adelantada',
  ON_SCHEDULE: 'según el plan',
  BEHIND: 'atrasada',
  NOT_AVAILABLE: 'sin datos de cronograma',
};

/** One sentence with the cost and schedule status, for example "Sobre presupuesto y atrasada". */
export function activityStatusText(status: Status): string {
  if (activityHealth(status) === 'noData') {
    return NOT_STARTED_TEXT;
  }
  return `${COST_TEXT[status.cost]} y ${SCHEDULE_TEXT[status.schedule]}`;
}

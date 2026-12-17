import type { Activity, Metrics, ProjectDetail, Status } from '@/shared/api/types';

/** What one row of the table shows. Activities and the project fill it the same way. */
export type TableRowValues = {
  name: string;
  metrics: Metrics;
  status: Status;
  plannedPercent: number | null;
  completedPercent: number | null;
};

const PROJECT_ROW_NAME = 'Proyecto';

type ActivityRowSource = Pick<
  Activity,
  'name' | 'metrics' | 'status' | 'plannedPercent' | 'percentComplete'
>;

type ProjectRowSource = Pick<ProjectDetail, 'metrics' | 'status' | 'percentOfBac'>;

export function activityRowValues({
  name,
  metrics,
  status,
  plannedPercent,
  percentComplete,
}: ActivityRowSource): TableRowValues {
  return { name, metrics, status, plannedPercent, completedPercent: percentComplete };
}

/**
 * The consolidated row. Its planned and completed percentages are the project's
 * PV and EV as a percentage of its BAC, as the API returns them in `percentOfBac`.
 */
export function projectRowValues({
  metrics,
  status,
  percentOfBac,
}: ProjectRowSource): TableRowValues {
  return {
    name: PROJECT_ROW_NAME,
    metrics,
    status,
    plannedPercent: percentOfBac.pv,
    completedPercent: percentOfBac.ev,
  };
}

import type { EvaluatedProject } from '../../../application/evaluated-project.js';
import type { Status } from '../../../domain/evm/evaluate-activity.js';
import { presentStatus } from './indicators.presenter.js';

/** `ProjectSummary` of the contract: only what the project list uses. */
export interface ProjectSummaryResponse {
  id: string;
  name: string;
  activityCount: number;
  cpi: number | null;
  spi: number | null;
  eac: number | null;
  status: Status;
}

export function presentProjectSummary(
  project: EvaluatedProject,
): ProjectSummaryResponse {
  const { metrics, status, activities } = project.evaluation;

  return {
    id: project.id,
    name: project.name,
    activityCount: activities.length,
    cpi: metrics.cpi,
    spi: metrics.spi,
    eac: metrics.eac,
    status: presentStatus(status),
  };
}

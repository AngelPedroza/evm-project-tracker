import type { EvaluatedProjectWithCutoff } from '../../../application/use-cases/get-project.use-case.js';
import type {
  ActivityEvaluation,
  Status,
} from '../../../domain/evm/evaluate-activity.js';
import type { PercentOfBac } from '../../../domain/evm/evaluate-project.js';
import { formatDateOnly } from '../date-only.js';
import {
  presentMetrics,
  presentStatus,
  type MetricsResponse,
} from './indicators.presenter.js';

/** `Activity` of the contract, with its dates as YYYY-MM-DD. */
export interface ActivityResponse {
  id: string;
  name: string;
  bac: number;
  startDate: string;
  endDate: string;
  percentComplete: number;
  actualCost: number;
  progressUpdatedAt: string;
  lastProgressUpdateId: string;
  plannedPercent: number;
  plannedPercentAtLastUpdate: number;
  daysSinceProgressUpdate: number;
  metrics: MetricsResponse;
  percentOfBac: PercentOfBac;
  status: Status;
}

/** `ProjectDetail` of the contract, with its dates as YYYY-MM-DD. */
export interface ProjectDetailResponse {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  cutoffDate: string;
  metrics: MetricsResponse;
  percentOfBac: PercentOfBac;
  status: Status;
  activities: ActivityResponse[];
}

export function presentProjectDetail(
  project: EvaluatedProjectWithCutoff,
): ProjectDetailResponse {
  const { metrics, percentOfBac, status, activities } = project.evaluation;

  return {
    id: project.id,
    name: project.name,
    startDate: formatDateOnly(project.startDate),
    endDate: formatDateOnly(project.endDate),
    cutoffDate: formatDateOnly(project.cutoffDate),
    metrics: presentMetrics(metrics),
    percentOfBac: presentPercentOfBac(percentOfBac),
    status: presentStatus(status),
    activities: activities.map(presentActivity),
  };
}

function presentActivity(activity: ActivityEvaluation): ActivityResponse {
  return {
    id: activity.id,
    name: activity.name,
    bac: activity.bac,
    startDate: formatDateOnly(activity.startDate),
    endDate: formatDateOnly(activity.endDate),
    percentComplete: activity.percentComplete,
    actualCost: activity.actualCost,
    progressUpdatedAt: activity.lastUpdatedAt.toISOString(),
    lastProgressUpdateId: activity.lastUpdateId,
    plannedPercent: activity.plannedPercent,
    plannedPercentAtLastUpdate: activity.plannedPercentAtLastUpdate,
    daysSinceProgressUpdate: activity.daysSinceLastUpdate,
    metrics: presentMetrics(activity.metrics),
    percentOfBac: presentPercentOfBac(activity.percentOfBac),
    status: presentStatus(activity.status),
  };
}

function presentPercentOfBac(percentOfBac: PercentOfBac): PercentOfBac {
  return {
    pv: percentOfBac.pv,
    ev: percentOfBac.ev,
    ac: percentOfBac.ac,
  };
}

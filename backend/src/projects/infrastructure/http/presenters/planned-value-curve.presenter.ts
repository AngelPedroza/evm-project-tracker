import type { ProjectPlannedValueCurve } from '../../../application/use-cases/get-planned-value-curve.use-case.js';
import type { PlannedValuePoint } from '../../../domain/evm/planned-value-curve.js';
import { formatDateOnly } from '../date-only.js';

export interface PlannedValuePointResponse {
  date: string;
  pv: number;
  percentOfBac: number | null;
}

/** `PlannedValueCurve` of the contract, with its dates as YYYY-MM-DD. */
export interface PlannedValueCurveResponse {
  projectId: string;
  startDate: string;
  endDate: string;
  bac: number;
  points: PlannedValuePointResponse[];
}

export function presentPlannedValueCurve(
  curve: ProjectPlannedValueCurve,
): PlannedValueCurveResponse {
  return {
    projectId: curve.projectId,
    startDate: formatDateOnly(curve.startDate),
    endDate: formatDateOnly(curve.endDate),
    bac: curve.bac,
    points: curve.points.map(presentPoint),
  };
}

function presentPoint(point: PlannedValuePoint): PlannedValuePointResponse {
  return {
    date: formatDateOnly(point.date),
    pv: point.pv,
    percentOfBac: point.percentOfBac,
  };
}

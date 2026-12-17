export type Id = string;

/** Date without time, as `YYYY-MM-DD`. */
export type DateOnly = string;

/** Date and time in ISO 8601, as the server returns it. */
export type DateTime = string;

export type CreatedId = {
  id: Id;
};

export type ProjectInput = {
  name: string;
  startDate: DateOnly;
  endDate: DateOnly;
};

export type ActivityInput = {
  name: string;
  bac: number;
  startDate: DateOnly;
  endDate: DateOnly;
  percentComplete: number;
  actualCost: number;
};

export type ActivityRenameInput = {
  name: string;
};

export type ProgressInput = {
  percentComplete: number;
  actualCost: number;
};

export type CostStatus = 'UNDER_BUDGET' | 'ON_BUDGET' | 'OVER_BUDGET' | 'NOT_AVAILABLE';

export type ScheduleStatus = 'AHEAD' | 'ON_SCHEDULE' | 'BEHIND' | 'NOT_AVAILABLE';

export type Status = {
  cost: CostStatus;
  schedule: ScheduleStatus;
};

export type Metrics = {
  bac: number;
  pv: number;
  ev: number;
  ac: number;
  cv: number;
  sv: number;
  cpi: number | null;
  spi: number | null;
  eac: number | null;
  vac: number | null;
};

export type ProjectSummary = {
  id: Id;
  name: string;
  activityCount: number;
  cpi: number | null;
  spi: number | null;
  eac: number | null;
  status: Status;
};

export type PercentOfBac = {
  pv: number | null;
  ev: number | null;
  ac: number | null;
};

export type Activity = {
  id: Id;
  name: string;
  bac: number;
  startDate: DateOnly;
  endDate: DateOnly;
  percentComplete: number;
  actualCost: number;
  progressUpdatedAt: DateTime;
  lastProgressUpdateId: Id;
  plannedPercent: number;
  plannedPercentAtLastUpdate: number;
  daysSinceProgressUpdate: number;
  metrics: Metrics;
  percentOfBac: PercentOfBac;
  status: Status;
};

export type ProjectDetail = {
  id: Id;
  name: string;
  startDate: DateOnly;
  endDate: DateOnly;
  cutoffDate: DateOnly;
  metrics: Metrics;
  percentOfBac: PercentOfBac;
  status: Status;
  activities: Activity[];
};

export type PlannedValuePoint = {
  date: DateOnly;
  pv: number;
  percentOfBac: number;
};

export type PlannedValueCurve = {
  projectId: Id;
  startDate: DateOnly;
  endDate: DateOnly;
  bac: number;
  points: PlannedValuePoint[];
};

import type { CostStatus, ProjectSummary, ScheduleStatus, Status } from '@/shared/api/types';

export const ALL_PROJECTS = 'ALL';

/** Filters by the status the API returns. Each project falls in exactly one status filter. */
export type StatusFilter = 'WITH_ALERTS' | 'ON_TRACK' | 'NO_DATA';

export type ProjectFilter = typeof ALL_PROJECTS | StatusFilter;

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  ALL_PROJECTS,
  'WITH_ALERTS',
  'ON_TRACK',
  'NO_DATA',
];

export type ProjectCountByFilter = Record<ProjectFilter, number>;

const ALERT_COST_STATUS: CostStatus = 'OVER_BUDGET';
const ALERT_SCHEDULE_STATUS: ScheduleStatus = 'BEHIND';
const ON_TRACK_COST_STATUSES: readonly CostStatus[] = ['UNDER_BUDGET', 'ON_BUDGET'];
const ON_TRACK_SCHEDULE_STATUSES: readonly ScheduleStatus[] = ['AHEAD', 'ON_SCHEDULE'];

function hasAlert({ cost, schedule }: Status): boolean {
  return cost === ALERT_COST_STATUS || schedule === ALERT_SCHEDULE_STATUS;
}

function isOnTrack({ cost, schedule }: Status): boolean {
  return ON_TRACK_COST_STATUSES.includes(cost) && ON_TRACK_SCHEDULE_STATUSES.includes(schedule);
}

/** Without an alert and without both indicators on track, at least one is not available. */
function lacksData(status: Status): boolean {
  return !hasAlert(status) && !isOnTrack(status);
}

const MATCHES_FILTER: Record<ProjectFilter, (status: Status) => boolean> = {
  [ALL_PROJECTS]: () => true,
  WITH_ALERTS: hasAlert,
  ON_TRACK: isOnTrack,
  NO_DATA: lacksData,
};

export function filterProjects(
  projects: readonly ProjectSummary[],
  filter: ProjectFilter,
): ProjectSummary[] {
  return projects.filter((project) => MATCHES_FILTER[filter](project.status));
}

export function countProjectsByFilter(projects: readonly ProjectSummary[]): ProjectCountByFilter {
  return {
    [ALL_PROJECTS]: projects.length,
    WITH_ALERTS: filterProjects(projects, 'WITH_ALERTS').length,
    ON_TRACK: filterProjects(projects, 'ON_TRACK').length,
    NO_DATA: filterProjects(projects, 'NO_DATA').length,
  };
}

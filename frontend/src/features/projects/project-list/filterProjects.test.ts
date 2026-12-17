import type { ProjectSummary } from '@/shared/api/types';

import { filterProjects } from './filterProjects';

const projectWithAlerts: ProjectSummary = {
  id: 'p1',
  name: 'Portal de clientes',
  activityCount: 4,
  cpi: 0.7229,
  spi: 0.6977,
  eac: 33200,
  status: { cost: 'OVER_BUDGET', schedule: 'BEHIND' },
};

const projectOnTrack: ProjectSummary = {
  id: 'p2',
  name: 'App de inventario',
  activityCount: 2,
  cpi: 1.08,
  spi: 1.05,
  eac: 46296,
  status: { cost: 'UNDER_BUDGET', schedule: 'AHEAD' },
};

const projects = [projectWithAlerts, projectOnTrack];

describe('filterProjects', () => {
  it('keeps the projects with alerts and drops the one on track', () => {
    expect(filterProjects(projects, 'WITH_ALERTS')).toEqual([projectWithAlerts]);
  });

  it('returns every project when no status filter is chosen', () => {
    expect(filterProjects(projects, 'ALL')).toEqual(projects);
  });
});

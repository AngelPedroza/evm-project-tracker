import { Activity } from '../../../src/projects/domain/activity.js';
import { ProgressUpdate } from '../../../src/projects/domain/progress-update.js';
import { Project } from '../../../src/projects/domain/project.js';

export const PROJECT_START = new Date('2026-11-16T00:00:00.000Z');
export const PROJECT_END = new Date('2027-01-15T00:00:00.000Z');
const RECORDED_AT = new Date('2026-12-14T09:00:00.000Z');

/**
 * A project with a single activity that spans the whole project:
 * BAC 10000, 40 % complete and an actual cost of 6000.
 */
export function buildProjectWithOneActivity(projectId: string): Project {
  return new Project({
    id: projectId,
    name: 'Customer portal',
    startDate: PROJECT_START,
    endDate: PROJECT_END,
    activities: [
      new Activity({
        id: `${projectId}-activity`,
        name: 'Projects API',
        bac: 10000,
        startDate: PROJECT_START,
        endDate: PROJECT_END,
        progressUpdates: [
          new ProgressUpdate(`${projectId}-update`, 40, 6000, RECORDED_AT),
        ],
      }),
    ],
  });
}

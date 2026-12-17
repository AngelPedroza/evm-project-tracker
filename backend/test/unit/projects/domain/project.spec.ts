import { Activity } from '../../../../src/projects/domain/activity.js';
import {
  ActivityNotFound,
  ActivityOutOfProjectRange,
  InvalidDateRange,
} from '../../../../src/projects/domain/errors.js';
import { ACTIVITIES, CUTOFF } from '../../support/evaluation.fixture.js';
import { ProgressUpdate } from '../../../../src/projects/domain/progress-update.js';
import { Project } from '../../../../src/projects/domain/project.js';

const PROJECT_START = new Date('2026-03-01T00:00:00.000Z');
const PROJECT_END = new Date('2026-06-30T00:00:00.000Z');
const ACTIVITY_START = new Date('2026-04-01T00:00:00.000Z');
const ACTIVITY_END = new Date('2026-04-30T00:00:00.000Z');
const RECORDED_AT = new Date('2026-04-01T09:00:00.000Z');
const EVALUATED_PROJECT_START = new Date('2026-11-01');
const EVALUATED_PROJECT_END = new Date('2027-01-30');
const DECIMALS = 4;

function buildActivity(startDate: Date, endDate: Date): Activity {
  return new Activity({
    id: 'activity-1',
    name: 'Design',
    bac: 10000,
    startDate,
    endDate,
    progressUpdates: [new ProgressUpdate('update-1', 0, 0, RECORDED_AT)],
  });
}

function buildProject(activities: Activity[] = []): Project {
  return new Project({
    id: 'project-1',
    name: 'Website',
    startDate: PROJECT_START,
    endDate: PROJECT_END,
    activities,
  });
}

function buildEvaluatedProject(): Project {
  return new Project({
    id: 'project-2',
    name: 'Portal de clientes',
    startDate: EVALUATED_PROJECT_START,
    endDate: EVALUATED_PROJECT_END,
    activities: ACTIVITIES.map(
      (activity) =>
        new Activity({
          id: activity.id,
          name: activity.name,
          bac: activity.bac,
          startDate: activity.startDate,
          endDate: activity.endDate,
          progressUpdates: [
            new ProgressUpdate(
              activity.lastUpdateId,
              activity.percentComplete,
              activity.actualCost,
              activity.lastUpdatedAt,
            ),
          ],
        }),
    ),
  });
}

function buildProjectWithActivity(): Project {
  return buildProject([buildActivity(ACTIVITY_START, ACTIVITY_END)]);
}

describe('Project', () => {
  it('is created without activities', () => {
    const project = buildProject();

    expect(project.name).toBe('Website');
    expect(project.activities).toHaveLength(0);
  });

  it('rejects an end date that is not after the start date', () => {
    expect(
      () =>
        new Project({
          id: 'project-1',
          name: 'Website',
          startDate: PROJECT_END,
          endDate: PROJECT_START,
        }),
    ).toThrow(InvalidDateRange);
  });

  it('adds an activity whose dates match the project range exactly', () => {
    const project = buildProject();

    project.addActivity(buildActivity(PROJECT_START, PROJECT_END));

    expect(project.activities).toHaveLength(1);
    expect(project.activities[0].id).toBe('activity-1');
  });

  it('rejects an activity that ends after the project', () => {
    const project = buildProject();
    const activity = buildActivity(
      ACTIVITY_START,
      new Date('2026-07-01T00:00:00.000Z'),
    );

    expect(() => project.addActivity(activity)).toThrow(
      ActivityOutOfProjectRange,
    );
    expect(project.activities).toHaveLength(0);
  });

  it('reschedules to a range that still contains its activities', () => {
    const project = buildProjectWithActivity();

    project.reschedule('Website v2', ACTIVITY_START, ACTIVITY_END);

    expect(project.name).toBe('Website v2');
    expect(project.startDate).toBe(ACTIVITY_START);
    expect(project.endDate).toBe(ACTIVITY_END);
  });

  it('rejects a reschedule that leaves an activity out and changes nothing', () => {
    const project = buildProjectWithActivity();

    expect(() =>
      project.reschedule(
        'Website v2',
        new Date('2026-04-15T00:00:00.000Z'),
        PROJECT_END,
      ),
    ).toThrow(ActivityOutOfProjectRange);
    expect(project.name).toBe('Website');
    expect(project.startDate).toBe(PROJECT_START);
    expect(project.endDate).toBe(PROJECT_END);
  });

  it('rejects a reschedule whose end date is not after its start date', () => {
    const project = buildProject();

    expect(() =>
      project.reschedule('Website', PROJECT_END, PROJECT_START),
    ).toThrow(InvalidDateRange);
  });

  it('changes an activity through the project', () => {
    const project = buildProjectWithActivity();

    project.renameActivity('activity-1', 'Detailed design');
    project.recordProgress(
      'activity-1',
      new ProgressUpdate(
        'update-2',
        30,
        2500,
        new Date('2026-04-10T09:00:00.000Z'),
      ),
    );
    project.correctLastProgress('activity-1', 'update-2', 35, 2700);

    const activity = project.activities[0];
    expect(activity.name).toBe('Detailed design');
    expect(activity.progressUpdates).toHaveLength(2);
    expect(activity.currentProgress.percentComplete).toBe(35);
    expect(activity.currentProgress.actualCost).toBe(2700);
  });

  it('removes an activity', () => {
    const project = buildProjectWithActivity();

    project.removeActivity('activity-1');

    expect(project.activities).toHaveLength(0);
  });

  it('rejects a change to an activity it does not have', () => {
    const project = buildProjectWithActivity();

    expect(() => project.removeActivity('activity-9')).toThrow(
      ActivityNotFound,
    );
  });

  it('evaluates its activities at the cutoff date', () => {
    const { metrics, status, activities } =
      buildEvaluatedProject().evaluate(CUTOFF);

    expect(metrics.bac).toBe(24000);
    expect(metrics.pv).toBeCloseTo(8600, DECIMALS);
    expect(metrics.ev).toBe(6000);
    expect(metrics.ac).toBe(8300);
    expect(metrics.cpi).toBeCloseTo(0.7229, DECIMALS);
    expect(metrics.spi).toBeCloseTo(0.6977, DECIMALS);
    expect(metrics.eac).toBeCloseTo(33200, DECIMALS);
    expect(metrics.vac).toBeCloseTo(-9200, DECIMALS);
    expect(status).toEqual({ cost: 'OVER_BUDGET', schedule: 'BEHIND' });
    expect(activities).toHaveLength(4);
  });
});

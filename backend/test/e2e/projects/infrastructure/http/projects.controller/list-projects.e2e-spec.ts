import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../../../../../../src/app.module.js';
import {
  ID_GENERATOR,
  type IdGenerator,
} from '../../../../../../src/projects/application/ports/id-generator.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../../../../../../src/projects/application/ports/project-repository.js';
import { Activity } from '../../../../../../src/projects/domain/activity.js';
import { ProgressUpdate } from '../../../../../../src/projects/domain/progress-update.js';
import { Project } from '../../../../../../src/projects/domain/project.js';
import type { ProjectSummaryResponse } from '../../../../../../src/projects/infrastructure/http/presenters/project-summary.presenter.js';

const PROJECT_START = new Date('2026-11-16T00:00:00.000Z');
const PROJECT_END = new Date('2027-01-15T00:00:00.000Z');
const ACTIVITY_BAC = 10000;
const PERCENT_COMPLETE = 40;
const ACTUAL_COST = 6000;
const RECORDED_AT = new Date('2026-12-14T09:00:00.000Z');
const DECIMALS = 4;
const SUMMARY_KEYS = [
  'activityCount',
  'cpi',
  'eac',
  'id',
  'name',
  'spi',
  'status',
];
const SCHEDULE_STATUSES = ['AHEAD', 'ON_SCHEDULE', 'BEHIND', 'NOT_AVAILABLE'];

function findSummary(
  summaries: ProjectSummaryResponse[],
  projectId: string,
): ProjectSummaryResponse {
  const summary = summaries.find((candidate) => candidate.id === projectId);
  if (!summary) {
    throw new Error(`The list has no summary for project ${projectId}`);
  }
  return summary;
}

describe('GET /projects (e2e)', () => {
  let app: INestApplication<App>;
  let repository: ProjectRepository;
  let idGenerator: IdGenerator;
  const savedProjectIds: string[] = [];

  async function saveProjectWithOneActivity(name: string): Promise<string> {
    const project = new Project({
      id: idGenerator.nextId(),
      name,
      startDate: PROJECT_START,
      endDate: PROJECT_END,
      activities: [
        new Activity({
          id: idGenerator.nextId(),
          name: 'Projects API',
          bac: ACTIVITY_BAC,
          startDate: PROJECT_START,
          endDate: PROJECT_END,
          progressUpdates: [
            new ProgressUpdate(
              idGenerator.nextId(),
              PERCENT_COMPLETE,
              ACTUAL_COST,
              RECORDED_AT,
            ),
          ],
        }),
      ],
    });
    await repository.save(project);
    savedProjectIds.push(project.id);
    return project.id;
  }

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    repository = app.get<ProjectRepository>(PROJECT_REPOSITORY);
    idGenerator = app.get<IdGenerator>(ID_GENERATOR);
  });

  afterAll(async () => {
    await Promise.all(savedProjectIds.map((id) => repository.delete(id)));
    await app.close();
  });

  it('answers 200 with the summary of each project, the newest first', async () => {
    const olderId = await saveProjectWithOneActivity('Customer portal');
    const newerId = await saveProjectWithOneActivity('Billing migration');

    const response = await request(app.getHttpServer()).get('/projects');

    expect(response.status).toBe(200);
    const summaries = response.body as ProjectSummaryResponse[];
    const ids = summaries.map((summary) => summary.id);
    expect(ids.indexOf(newerId)).toBeLessThan(ids.indexOf(olderId));

    const older = findSummary(summaries, olderId);
    expect(Object.keys(older).sort()).toEqual(SUMMARY_KEYS);
    expect(older).toMatchObject({
      id: olderId,
      name: 'Customer portal',
      activityCount: 1,
    });
    // EV = 40 % × 10000 = 4000 and AC = 6000: CPI = 4000 / 6000 and
    // EAC = 10000 / CPI = 15000, whatever the date of the request.
    expect(older.cpi).toBeCloseTo(0.6667, DECIMALS);
    expect(older.eac).toBeCloseTo(15000, DECIMALS);
    // SPI depends on the date of the request: a number, or null before the start.
    expect(older.spi === null || typeof older.spi === 'number').toBe(true);
    expect(Object.keys(older.status).sort()).toEqual(['cost', 'schedule']);
    expect(older.status.cost).toBe('OVER_BUDGET');
    expect(SCHEDULE_STATUSES).toContain(older.status.schedule);
  });
});

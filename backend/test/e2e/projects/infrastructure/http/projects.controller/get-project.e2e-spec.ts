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
import type { ProjectDetailResponse } from '../../../../../../src/projects/infrastructure/http/presenters/project-detail.presenter.js';

const PROJECT_START_TEXT = '2026-11-01';
const PROJECT_END_TEXT = '2027-01-30';
const ACTIVITY_NAME = 'API de proyectos';
const ACTIVITY_START_TEXT = '2026-11-16';
const ACTIVITY_END_TEXT = '2027-01-15';
const ACTIVITY_BAC = 10000;
const PERCENT_COMPLETE = 40;
const ACTUAL_COST = 6000;
const RECORDED_AT_TEXT = '2026-12-14T15:30:00.000Z';
const INDEX_DECIMALS = 4;
const PERCENT_DECIMALS = 2;
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const NOT_FOUND_BODY = { statusCode: 404, message: 'Project not found' };
const PROJECT_KEYS = [
  'activities',
  'cutoffDate',
  'endDate',
  'id',
  'metrics',
  'name',
  'percentOfBac',
  'startDate',
  'status',
];
const ACTIVITY_KEYS = [
  'actualCost',
  'bac',
  'daysSinceProgressUpdate',
  'endDate',
  'id',
  'lastProgressUpdateId',
  'metrics',
  'name',
  'percentComplete',
  'percentOfBac',
  'plannedPercent',
  'plannedPercentAtLastUpdate',
  'progressUpdatedAt',
  'startDate',
  'status',
];
const METRICS_KEYS = [
  'ac',
  'bac',
  'cpi',
  'cv',
  'eac',
  'ev',
  'pv',
  'spi',
  'sv',
  'vac',
];
const SCHEDULE_STATUSES = ['AHEAD', 'ON_SCHEDULE', 'BEHIND', 'NOT_AVAILABLE'];

describe('GET /projects/:projectId (e2e)', () => {
  let app: INestApplication<App>;
  let repository: ProjectRepository;
  let idGenerator: IdGenerator;
  const savedProjectIds: string[] = [];

  async function saveProject(activities: Activity[]): Promise<string> {
    const project = new Project({
      id: idGenerator.nextId(),
      name: 'Portal de clientes',
      startDate: new Date(PROJECT_START_TEXT),
      endDate: new Date(PROJECT_END_TEXT),
      activities,
    });
    await repository.save(project);
    savedProjectIds.push(project.id);
    return project.id;
  }

  function projectDetailOf(id: string) {
    return request(app.getHttpServer()).get(`/projects/${id}`);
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

  it('answers 200 with the project, its activities and their indicators', async () => {
    const progressUpdateId = idGenerator.nextId();
    const activityId = idGenerator.nextId();
    const projectId = await saveProject([
      new Activity({
        id: activityId,
        name: ACTIVITY_NAME,
        bac: ACTIVITY_BAC,
        startDate: new Date(ACTIVITY_START_TEXT),
        endDate: new Date(ACTIVITY_END_TEXT),
        progressUpdates: [
          new ProgressUpdate(
            progressUpdateId,
            PERCENT_COMPLETE,
            ACTUAL_COST,
            new Date(RECORDED_AT_TEXT),
          ),
        ],
      }),
    ]);

    const response = await projectDetailOf(projectId);

    expect(response.status).toBe(200);
    const detail = response.body as ProjectDetailResponse;
    expect(Object.keys(detail).sort()).toEqual(PROJECT_KEYS);
    expect(detail).toMatchObject({
      id: projectId,
      startDate: PROJECT_START_TEXT,
      endDate: PROJECT_END_TEXT,
    });
    expect(detail.cutoffDate).toMatch(DATE_ONLY);
    expect(detail.activities).toHaveLength(1);

    const [activity] = detail.activities;
    expect(Object.keys(activity).sort()).toEqual(ACTIVITY_KEYS);
    expect(Object.keys(activity.metrics).sort()).toEqual(METRICS_KEYS);
    expect(Object.keys(activity.status).sort()).toEqual(['cost', 'schedule']);
    expect(activity).toMatchObject({
      id: activityId,
      name: ACTIVITY_NAME,
      bac: ACTIVITY_BAC,
      startDate: ACTIVITY_START_TEXT,
      endDate: ACTIVITY_END_TEXT,
      percentComplete: PERCENT_COMPLETE,
      actualCost: ACTUAL_COST,
      progressUpdatedAt: RECORDED_AT_TEXT,
      lastProgressUpdateId: progressUpdateId,
    });
    // EV = 40 % × 10000 = 4000 and AC = 6000, whatever the date of the request:
    // CV = −2000, CPI = 4000 / 6000, EAC = 10000 / CPI = 15000, VAC = −5000.
    expect(activity.metrics).toMatchObject({
      bac: ACTIVITY_BAC,
      ev: 4000,
      ac: ACTUAL_COST,
      cv: -2000,
      eac: 15000,
      vac: -5000,
    });
    expect(activity.metrics.cpi).toBeCloseTo(0.6667, INDEX_DECIMALS);
    expect(activity.status.cost).toBe('OVER_BUDGET');
    // Against a BAC of 10000: EV 4000 is 40 % and AC 6000 is 60 %.
    expect(activity.percentOfBac).toMatchObject({ ev: 40, ac: 60 });
    // From November 16 to December 14 are 28 of the 60 planned days.
    expect(activity.plannedPercentAtLastUpdate).toBeCloseTo(
      46.67,
      PERCENT_DECIMALS,
    );
    // These depend on the date of the request: only their types are checked.
    expect(typeof activity.metrics.pv).toBe('number');
    expect(typeof activity.metrics.sv).toBe('number');
    expect(
      activity.metrics.spi === null || typeof activity.metrics.spi === 'number',
    ).toBe(true);
    expect(typeof activity.plannedPercent).toBe('number');
    expect(Number.isInteger(activity.daysSinceProgressUpdate)).toBe(true);
    expect(SCHEDULE_STATUSES).toContain(activity.status.schedule);
  });

  it('answers 200 with zero sums and unavailable indexes for a project without activities', async () => {
    const projectId = await saveProject([]);

    const response = await projectDetailOf(projectId);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      id: projectId,
      name: 'Portal de clientes',
      startDate: PROJECT_START_TEXT,
      endDate: PROJECT_END_TEXT,
      cutoffDate: expect.stringMatching(DATE_ONLY),
      metrics: {
        bac: 0,
        pv: 0,
        ev: 0,
        ac: 0,
        cv: 0,
        sv: 0,
        cpi: null,
        spi: null,
        eac: null,
        vac: null,
      },
      percentOfBac: { pv: null, ev: null, ac: null },
      status: { cost: 'NOT_AVAILABLE', schedule: 'NOT_AVAILABLE' },
      activities: [],
    });
  });

  it('answers 404 for an unknown project id', async () => {
    const response = await projectDetailOf(idGenerator.nextId());

    expect(response.status).toBe(404);
    expect(response.body).toEqual(NOT_FOUND_BODY);
  });
});

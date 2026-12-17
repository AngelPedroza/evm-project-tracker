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

const ORIGINAL_NAME = 'Portal de clientes';
const ORIGINAL_START = '2026-11-01T00:00:00.000Z';
const ORIGINAL_END = '2027-01-30T00:00:00.000Z';
const ACTIVITY_START = '2026-11-16T00:00:00.000Z';
const ACTIVITY_END = '2027-01-15T00:00:00.000Z';
const ACTIVITY_BAC = 10000;
const PERCENT_COMPLETE = 40;
const ACTUAL_COST = 6000;
const RECORDED_AT = '2026-12-14T09:00:00.000Z';

// Still contains the activity, which runs from November 16 to January 15.
const WIDER_SCHEDULE = {
  name: 'Portal de clientes v2',
  startDate: '2026-11-10',
  endDate: '2027-02-15',
};
const WIDER_START = '2026-11-10T00:00:00.000Z';
const WIDER_END = '2027-02-15T00:00:00.000Z';
// Starts after the activity starts, so the activity would fall outside.
const SHRUNK_SCHEDULE = {
  name: ORIGINAL_NAME,
  startDate: '2026-12-01',
  endDate: '2027-01-30',
};

describe('PUT /projects/:projectId (e2e)', () => {
  let app: INestApplication<App>;
  let repository: ProjectRepository;
  let idGenerator: IdGenerator;
  const savedProjectIds: string[] = [];

  async function saveProjectWithOneActivity(): Promise<string> {
    const project = new Project({
      id: idGenerator.nextId(),
      name: ORIGINAL_NAME,
      startDate: new Date(ORIGINAL_START),
      endDate: new Date(ORIGINAL_END),
      activities: [
        new Activity({
          id: idGenerator.nextId(),
          name: 'API de proyectos',
          bac: ACTIVITY_BAC,
          startDate: new Date(ACTIVITY_START),
          endDate: new Date(ACTIVITY_END),
          progressUpdates: [
            new ProgressUpdate(
              idGenerator.nextId(),
              PERCENT_COMPLETE,
              ACTUAL_COST,
              new Date(RECORDED_AT),
            ),
          ],
        }),
      ],
    });
    await repository.save(project);
    savedProjectIds.push(project.id);
    return project.id;
  }

  function updateProject(projectId: string, body: object) {
    return request(app.getHttpServer())
      .put(`/projects/${projectId}`)
      .send(body);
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

  it('answers 204 without a body and stores the new name and dates', async () => {
    const projectId = await saveProjectWithOneActivity();

    const response = await updateProject(projectId, WIDER_SCHEDULE);

    expect(response.status).toBe(204);
    expect(response.text).toBe('');
    const stored = await repository.getById(projectId);
    expect(stored.name).toBe(WIDER_SCHEDULE.name);
    expect(stored.startDate.toISOString()).toBe(WIDER_START);
    expect(stored.endDate.toISOString()).toBe(WIDER_END);
    expect(stored.activities).toHaveLength(1);
  });

  it('answers 400 and changes nothing when an activity would fall outside the new dates', async () => {
    const projectId = await saveProjectWithOneActivity();

    const response = await updateProject(projectId, SHRUNK_SCHEDULE);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      statusCode: 400,
      message: 'Validation failed',
      errors: [
        {
          field: 'startDate',
          message: 'startDate and endDate must be within the project dates',
        },
      ],
    });
    const stored = await repository.getById(projectId);
    expect(stored.name).toBe(ORIGINAL_NAME);
    expect(stored.startDate.toISOString()).toBe(ORIGINAL_START);
    expect(stored.endDate.toISOString()).toBe(ORIGINAL_END);
  });

  it('answers 404 for an unknown project id', async () => {
    const response = await updateProject(idGenerator.nextId(), WIDER_SCHEDULE);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      statusCode: 404,
      message: 'Project not found',
    });
  });
});

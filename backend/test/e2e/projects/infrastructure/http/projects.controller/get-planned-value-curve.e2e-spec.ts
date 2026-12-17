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
import type { PlannedValueCurveResponse } from '../../../../../../src/projects/infrastructure/http/presenters/planned-value-curve.presenter.js';

const START_TEXT = '2026-11-16';
const END_TEXT = '2027-01-15';
const ACTIVITY_BAC = 10000;
// From November 16 to January 15, both included: 15 + 31 + 15 days.
const DAYS_FROM_START_TO_END = 61;
const MALFORMED_ID = 'not-an-object-id';
const NOT_FOUND_BODY = { statusCode: 404, message: 'Project not found' };

describe('GET /projects/:projectId/planned-value-curve (e2e)', () => {
  let app: INestApplication<App>;
  let repository: ProjectRepository;
  let idGenerator: IdGenerator;
  let projectId: string;

  function curveOf(id: string) {
    return request(app.getHttpServer()).get(
      `/projects/${id}/planned-value-curve`,
    );
  }

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    repository = app.get<ProjectRepository>(PROJECT_REPOSITORY);
    idGenerator = app.get<IdGenerator>(ID_GENERATOR);

    const startDate = new Date(START_TEXT);
    const endDate = new Date(END_TEXT);
    const project = new Project({
      id: idGenerator.nextId(),
      name: 'Customer portal',
      startDate,
      endDate,
      activities: [
        new Activity({
          id: idGenerator.nextId(),
          name: 'Projects API',
          bac: ACTIVITY_BAC,
          startDate,
          endDate,
          progressUpdates: [
            new ProgressUpdate(idGenerator.nextId(), 0, 0, startDate),
          ],
        }),
      ],
    });
    await repository.save(project);
    projectId = project.id;
  });

  afterAll(async () => {
    await repository.delete(projectId);
    await app.close();
  });

  it('answers 200 with one planned value point per day of the project', async () => {
    const response = await curveOf(projectId);

    expect(response.status).toBe(200);
    const curve = response.body as PlannedValueCurveResponse;
    expect(Object.keys(curve).sort()).toEqual([
      'bac',
      'endDate',
      'points',
      'projectId',
      'startDate',
    ]);
    expect(curve).toMatchObject({
      projectId,
      startDate: START_TEXT,
      endDate: END_TEXT,
      bac: ACTIVITY_BAC,
    });
    expect(curve.points).toHaveLength(DAYS_FROM_START_TO_END);
    expect(curve.points[0]).toEqual({
      date: START_TEXT,
      pv: 0,
      percentOfBac: 0,
    });
    expect(curve.points.at(-1)).toEqual({
      date: END_TEXT,
      pv: ACTIVITY_BAC,
      percentOfBac: 100,
    });
  });

  it('answers 404 for an unknown project id', async () => {
    const response = await curveOf(idGenerator.nextId());

    expect(response.status).toBe(404);
    expect(response.body).toEqual(NOT_FOUND_BODY);
  });

  it('answers 404 for a malformed project id', async () => {
    const response = await curveOf(MALFORMED_ID);

    expect(response.status).toBe(404);
    expect(response.body).toEqual(NOT_FOUND_BODY);
  });
});

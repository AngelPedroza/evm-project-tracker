import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../../../../../../src/app.module.js';
import type { CreatedId } from '../../../../../../src/projects/application/created-id.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../../../../../../src/projects/application/ports/project-repository.js';

const PROJECT_NAME = 'Portal de clientes';
const BLANK_NAME = '   ';
const START_DATE_TEXT = '2026-11-01';
const END_DATE_TEXT = '2027-01-30';
const START_AT_UTC_MIDNIGHT = '2026-11-01T00:00:00.000Z';
const END_AT_UTC_MIDNIGHT = '2027-01-30T00:00:00.000Z';
const OBJECT_ID = /^[0-9a-f]{24}$/;

describe('POST /projects (e2e)', () => {
  let app: INestApplication<App>;
  let repository: ProjectRepository;
  const createdProjectIds: string[] = [];

  function createProject(body: object) {
    return request(app.getHttpServer()).post('/projects').send(body);
  }

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    repository = app.get<ProjectRepository>(PROJECT_REPOSITORY);
  });

  afterAll(async () => {
    await Promise.all(createdProjectIds.map((id) => repository.delete(id)));
    await app.close();
  });

  it('answers 201 with the id and stores the project with its dates at UTC midnight', async () => {
    const response = await createProject({
      name: PROJECT_NAME,
      startDate: START_DATE_TEXT,
      endDate: END_DATE_TEXT,
    });

    expect(response.status).toBe(201);
    const { id } = response.body as CreatedId;
    createdProjectIds.push(id);
    expect(Object.keys(response.body as CreatedId)).toEqual(['id']);
    expect(id).toMatch(OBJECT_ID);

    const stored = await repository.getById(id);
    expect(stored.name).toBe(PROJECT_NAME);
    expect(stored.startDate.toISOString()).toBe(START_AT_UTC_MIDNIGHT);
    expect(stored.endDate.toISOString()).toBe(END_AT_UTC_MIDNIGHT);
    expect(stored.activities).toEqual([]);
  });

  it('answers 400 naming the name field when the name is blank', async () => {
    const response = await createProject({
      name: BLANK_NAME,
      startDate: START_DATE_TEXT,
      endDate: END_DATE_TEXT,
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      statusCode: 400,
      message: 'Validation failed',
      errors: [{ field: 'name', message: 'name should not be empty' }],
    });
  });

  it('answers 400 naming the end date when it is not after the start date', async () => {
    const response = await createProject({
      name: PROJECT_NAME,
      startDate: START_DATE_TEXT,
      endDate: START_DATE_TEXT,
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      statusCode: 400,
      message: 'Validation failed',
      errors: [
        { field: 'endDate', message: 'endDate must be after startDate' },
      ],
    });
  });
});

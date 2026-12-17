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
import { ProjectNotFound } from '../../../../../../src/projects/domain/errors.js';
import { Project } from '../../../../../../src/projects/domain/project.js';

const PROJECT_START = new Date('2026-11-01T00:00:00.000Z');
const PROJECT_END = new Date('2027-01-30T00:00:00.000Z');

describe('DELETE /projects/:projectId (e2e)', () => {
  let app: INestApplication<App>;
  let repository: ProjectRepository;
  let idGenerator: IdGenerator;
  const savedProjectIds: string[] = [];

  async function saveProject(): Promise<string> {
    const project = new Project({
      id: idGenerator.nextId(),
      name: 'Portal de clientes',
      startDate: PROJECT_START,
      endDate: PROJECT_END,
    });
    await repository.save(project);
    savedProjectIds.push(project.id);
    return project.id;
  }

  function deleteProject(projectId: string) {
    return request(app.getHttpServer()).delete(`/projects/${projectId}`);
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
    // Removes what a failed test left behind. The projects the endpoint
    // already deleted answer `ProjectNotFound`, which is expected here.
    await Promise.allSettled(
      savedProjectIds.map((id) => repository.delete(id)),
    );
    await app.close();
  });

  it('answers 204 without a body and removes the project', async () => {
    const projectId = await saveProject();

    const response = await deleteProject(projectId);

    expect(response.status).toBe(204);
    expect(response.text).toBe('');
    await expect(repository.getById(projectId)).rejects.toBeInstanceOf(
      ProjectNotFound,
    );
  });

  it('answers 404 for an unknown project id', async () => {
    const response = await deleteProject(idGenerator.nextId());

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      statusCode: 404,
      message: 'Project not found',
    });
  });
});

import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import type { App } from 'supertest/types.js';
import { AppModule } from '../../src/app.module.js';
import {
  ID_GENERATOR,
  type IdGenerator,
} from '../../src/projects/application/ports/id-generator.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../../src/projects/application/ports/project-repository.js';
import { Project } from '../../src/projects/domain/project.js';

export const PROJECT_START = new Date('2026-11-16');
export const PROJECT_END = new Date('2027-01-15');

/** The whole application, started against the e2e test database. */
export interface ProjectsApp {
  app: INestApplication<App>;
  repository: ProjectRepository;
  idGenerator: IdGenerator;
}

export async function startProjectsApp(): Promise<ProjectsApp> {
  const moduleFixture = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();
  const app = moduleFixture.createNestApplication<INestApplication<App>>();
  await app.init();

  return {
    app,
    repository: app.get<ProjectRepository>(PROJECT_REPOSITORY),
    idGenerator: app.get<IdGenerator>(ID_GENERATOR),
  };
}

/** Saves a project without activities, from November 16, 2026 to January 15, 2027. */
export async function saveProject({
  repository,
  idGenerator,
}: ProjectsApp): Promise<Project> {
  const project = new Project({
    id: idGenerator.nextId(),
    name: 'Customer portal',
    startDate: PROJECT_START,
    endDate: PROJECT_END,
  });
  await repository.save(project);
  return project;
}

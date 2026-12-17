import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from '../../../../../src/app.module.js';
import { ConcurrencyConflict } from '../../../../../src/projects/application/errors.js';
import {
  ID_GENERATOR,
  type IdGenerator,
} from '../../../../../src/projects/application/ports/id-generator.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../../../../../src/projects/application/ports/project-repository.js';
import { Activity } from '../../../../../src/projects/domain/activity.js';
import { ProjectNotFound } from '../../../../../src/projects/domain/errors.js';
import { ProgressUpdate } from '../../../../../src/projects/domain/progress-update.js';
import { Project } from '../../../../../src/projects/domain/project.js';

const PROJECT_NAME = 'Warehouse migration';
const PROJECT_START = new Date('2026-01-01T00:00:00.000Z');
const PROJECT_END = new Date('2026-03-01T00:00:00.000Z');
const ACTIVITY_NAME = 'Design';
const ACTIVITY_BAC = 1000;
const ACTIVITY_START = new Date('2026-01-05T00:00:00.000Z');
const ACTIVITY_END = new Date('2026-01-20T00:00:00.000Z');
const FIRST_RECORDED_AT = new Date('2026-01-05T14:30:00.000Z');
const SECOND_PERCENT = 40;
const SECOND_COST = 350;
const SECOND_RECORDED_AT = new Date('2026-01-10T09:00:00.000Z');
const THIRD_PERCENT = 55;
const THIRD_COST = 600;
const THIRD_RECORDED_AT = new Date('2026-01-10T09:00:01.000Z');
const MALFORMED_ID = 'not-an-object-id';

describe('MongooseProjectRepository (e2e)', () => {
  let app: INestApplication;
  let repository: ProjectRepository;
  let idGenerator: IdGenerator;
  const savedProjectIds: string[] = [];

  function buildProjectWithOneActivity(): Project {
    const firstUpdate = new ProgressUpdate(
      idGenerator.nextId(),
      0,
      0,
      FIRST_RECORDED_AT,
    );
    const activity = new Activity({
      id: idGenerator.nextId(),
      name: ACTIVITY_NAME,
      bac: ACTIVITY_BAC,
      startDate: ACTIVITY_START,
      endDate: ACTIVITY_END,
      progressUpdates: [firstUpdate],
    });
    return new Project({
      id: idGenerator.nextId(),
      name: PROJECT_NAME,
      startDate: PROJECT_START,
      endDate: PROJECT_END,
      activities: [activity],
    });
  }

  async function saveProjectWithOneActivity(): Promise<Project> {
    const project = buildProjectWithOneActivity();
    await repository.save(project);
    savedProjectIds.push(project.id);
    return project;
  }

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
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

  it('returns an aggregate equal to the one that was saved', async () => {
    const project = await saveProjectWithOneActivity();

    const loaded = await repository.getById(project.id);

    expect(loaded).toEqual(project);
    expect(loaded.id).toBe(project.id);
    expect(loaded.startDate).toEqual(PROJECT_START);
    expect(loaded.activities[0].id).toBe(project.activities[0].id);
    expect(loaded.activities[0].bac).toBe(ACTIVITY_BAC);
    expect(loaded.activities[0].endDate).toEqual(ACTIVITY_END);
    expect(loaded.activities[0].currentProgress).toEqual(
      project.activities[0].currentProgress,
    );
  });

  it('keeps the activity and progress ids when a progress update is added', async () => {
    const { id, activities } = await saveProjectWithOneActivity();
    const [activity] = activities;
    const secondUpdateId = idGenerator.nextId();

    const loaded = await repository.getById(id);
    loaded.recordProgress(
      activity.id,
      new ProgressUpdate(
        secondUpdateId,
        SECOND_PERCENT,
        SECOND_COST,
        SECOND_RECORDED_AT,
      ),
    );
    await repository.save(loaded);

    const reloaded = await repository.getById(id);
    const progressUpdates = reloaded.activities[0].progressUpdates;
    expect(reloaded.activities[0].id).toBe(activity.id);
    expect(progressUpdates.map((update) => update.id)).toEqual([
      activity.currentProgress.id,
      secondUpdateId,
    ]);
    expect(progressUpdates[1].percentComplete).toBe(SECOND_PERCENT);
    expect(progressUpdates[1].actualCost).toBe(SECOND_COST);
    expect(progressUpdates[1].recordedAt).toEqual(SECOND_RECORDED_AT);
  });

  it('throws ProjectNotFound for an unknown id and for a malformed id', async () => {
    await expect(
      repository.getById(idGenerator.nextId()),
    ).rejects.toBeInstanceOf(ProjectNotFound);
    await expect(repository.getById(MALFORMED_ID)).rejects.toBeInstanceOf(
      ProjectNotFound,
    );
  });

  it('rejects the second of two concurrent saves of the same project', async () => {
    const { id, activities } = await saveProjectWithOneActivity();
    const activityId = activities[0].id;

    const firstCopy = await repository.getById(id);
    const secondCopy = await repository.getById(id);
    firstCopy.recordProgress(
      activityId,
      new ProgressUpdate(
        idGenerator.nextId(),
        SECOND_PERCENT,
        SECOND_COST,
        SECOND_RECORDED_AT,
      ),
    );
    secondCopy.recordProgress(
      activityId,
      new ProgressUpdate(
        idGenerator.nextId(),
        THIRD_PERCENT,
        THIRD_COST,
        THIRD_RECORDED_AT,
      ),
    );
    await repository.save(firstCopy);

    await expect(repository.save(secondCopy)).rejects.toBeInstanceOf(
      ConcurrencyConflict,
    );

    const reloaded = await repository.getById(id);
    expect(reloaded).toEqual(firstCopy);
    expect(reloaded.activities[0].progressUpdates).toHaveLength(2);
    expect(reloaded.activities[0].currentProgress.percentComplete).toBe(
      SECOND_PERCENT,
    );
  });
});

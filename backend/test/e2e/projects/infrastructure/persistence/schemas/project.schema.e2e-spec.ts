import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
import { Connection, Error as MongooseError, Types } from 'mongoose';
import { AppModule } from '../../../../../../src/app.module.js';
import {
  Project,
  ProjectDocument,
  ProjectModel,
  ProjectSchema,
} from '../../../../../../src/projects/infrastructure/persistence/schemas/project.schema.js';

const PROJECT_NAME = 'Warehouse migration';
const PROJECT_START = new Date('2026-01-01T00:00:00.000Z');
const PROJECT_END = new Date('2026-03-01T00:00:00.000Z');
const ACTIVITY_NAME = 'Design';
const ACTIVITY_BAC = 1000;
const ACTIVITY_START = new Date('2026-01-05T00:00:00.000Z');
const ACTIVITY_END = new Date('2026-01-20T00:00:00.000Z');
const FIRST_UPDATE = {
  percentComplete: 0,
  actualCost: 0,
  recordedAt: new Date('2026-01-05T14:30:00.000Z'),
};
const SECOND_UPDATE = {
  percentComplete: 40,
  actualCost: 350,
  recordedAt: new Date('2026-01-10T09:00:00.000Z'),
};
const THIRD_UPDATE = {
  percentComplete: 55,
  actualCost: 600,
  recordedAt: new Date('2026-01-10T09:00:01.000Z'),
};
const CHANGED_BAC = 9999;

describe('Project schema (e2e)', () => {
  let app: INestApplication;
  let projectModel: ProjectModel;
  const createdProjectIds: Types.ObjectId[] = [];

  async function saveProjectWithOneActivity(): Promise<Types.ObjectId> {
    const project = await projectModel.create({
      name: PROJECT_NAME,
      startDate: PROJECT_START,
      endDate: PROJECT_END,
      activities: [
        {
          name: ACTIVITY_NAME,
          bac: ACTIVITY_BAC,
          startDate: ACTIVITY_START,
          endDate: ACTIVITY_END,
          progressUpdates: [FIRST_UPDATE],
        },
      ],
    });
    createdProjectIds.push(project._id);
    return project._id;
  }

  async function loadProject(id: Types.ObjectId): Promise<ProjectDocument> {
    return projectModel.findById(id).orFail().exec();
  }

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    const connection = app.get<Connection>(getConnectionToken());
    projectModel = connection.model<Project, ProjectModel>(
      Project.name,
      ProjectSchema,
    );
  });

  afterAll(async () => {
    await projectModel.deleteMany({ _id: { $in: createdProjectIds } });
    await app.close();
  });

  it('stores a project with one activity and one progress update', async () => {
    const projectId = await saveProjectWithOneActivity();

    const project = await loadProject(projectId);
    const [activity] = project.activities;
    const [progressUpdate] = activity.progressUpdates;

    expect(project._id).toBeInstanceOf(Types.ObjectId);
    expect(project.name).toBe(PROJECT_NAME);
    expect(project.startDate).toEqual(PROJECT_START);
    expect(project.endDate).toEqual(PROJECT_END);
    expect(project.activities).toHaveLength(1);

    expect(activity._id).toBeInstanceOf(Types.ObjectId);
    expect(activity.name).toBe(ACTIVITY_NAME);
    expect(activity.bac).toBe(ACTIVITY_BAC);
    expect(activity.startDate).toEqual(ACTIVITY_START);
    expect(activity.endDate).toEqual(ACTIVITY_END);
    expect(activity.progressUpdates).toHaveLength(1);

    expect(progressUpdate._id).toBeInstanceOf(Types.ObjectId);
    expect(progressUpdate.percentComplete).toBe(FIRST_UPDATE.percentComplete);
    expect(progressUpdate.actualCost).toBe(FIRST_UPDATE.actualCost);
    expect(progressUpdate.recordedAt).toEqual(FIRST_UPDATE.recordedAt);
  });

  it('ignores a change to the bac of an already saved activity', async () => {
    const projectId = await saveProjectWithOneActivity();

    const project = await loadProject(projectId);
    project.activities[0].bac = CHANGED_BAC;
    await project.save();

    const reloaded = await loadProject(projectId);
    expect(project.activities[0].bac).toBe(ACTIVITY_BAC);
    expect(reloaded.activities[0].bac).toBe(ACTIVITY_BAC);
  });

  it('rejects the second of two concurrent progress updates on the same activity', async () => {
    const projectId = await saveProjectWithOneActivity();

    const firstCopy = await loadProject(projectId);
    const secondCopy = await loadProject(projectId);
    firstCopy.activities[0].progressUpdates.push(SECOND_UPDATE);
    secondCopy.activities[0].progressUpdates.push(THIRD_UPDATE);
    await firstCopy.save();

    await expect(secondCopy.save()).rejects.toBeInstanceOf(
      MongooseError.VersionError,
    );

    const reloaded = await loadProject(projectId);
    expect(reloaded.activities[0].progressUpdates).toHaveLength(2);
    expect(reloaded.activities[0].progressUpdates[1].percentComplete).toBe(
      SECOND_UPDATE.percentComplete,
    );
  });
});

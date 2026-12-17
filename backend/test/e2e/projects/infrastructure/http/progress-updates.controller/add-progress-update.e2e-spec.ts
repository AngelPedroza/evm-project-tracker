import request from 'supertest';
import type { CreatedId } from '../../../../../../src/projects/application/created-id.js';
import {
  saveProjectWithActivity,
  startProjectsApp,
  type ProjectsApp,
} from '../../../../support/projects-app.js';

const ID_FORMAT = /^[0-9a-f]{24}$/;
const FIRST_RECORD = {
  percentComplete: 10,
  actualCost: 1000,
  recordedAt: new Date('2026-11-20T09:00:00.000Z'),
};
const NEW_PROGRESS = { percentComplete: 40, actualCost: 6000 };

describe('POST /projects/:projectId/activities/:activityId/progress-updates (e2e)', () => {
  let projectsApp: ProjectsApp;
  let projectId: string;
  let activityId: string;

  function addProgressUpdate(targetProjectId: string) {
    return request(projectsApp.app.getHttpServer())
      .post(
        `/projects/${targetProjectId}/activities/${activityId}/progress-updates`,
      )
      .send(NEW_PROGRESS);
  }

  beforeAll(async () => {
    projectsApp = await startProjectsApp();
    const project = await saveProjectWithActivity(projectsApp, [FIRST_RECORD]);
    projectId = project.id;
    activityId = project.activities[0].id;
  });

  afterAll(async () => {
    await projectsApp.repository.delete(projectId);
    await projectsApp.app.close();
  });

  it('answers 201 with the id and keeps the earlier record', async () => {
    const response = await addProgressUpdate(projectId);

    expect(response.status).toBe(201);
    expect(Object.keys(response.body as CreatedId)).toEqual(['id']);
    const { id } = response.body as CreatedId;
    expect(id).toMatch(ID_FORMAT);

    const project = await projectsApp.repository.getById(projectId);
    const [activity] = project.activities;
    expect(activity.progressUpdates).toHaveLength(2);
    expect(activity.progressUpdates[0]).toMatchObject(FIRST_RECORD);
    expect(activity.currentProgress).toMatchObject({ id, ...NEW_PROGRESS });
  });

  it('answers 404 for an unknown project', async () => {
    const response = await addProgressUpdate(projectsApp.idGenerator.nextId());

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      statusCode: 404,
      message: 'Project not found',
    });
  });
});

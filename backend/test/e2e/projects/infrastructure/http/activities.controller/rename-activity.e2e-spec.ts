import request from 'supertest';
import {
  ACTIVITY_BAC,
  PROJECT_END,
  PROJECT_START,
  saveProjectWithActivity,
  startProjectsApp,
  type ProjectsApp,
} from '../../../../support/projects-app.js';

const NEW_NAME = 'Projects and activities API';
const RECORDED_AT = new Date('2026-11-20T09:00:00.000Z');

describe('PATCH /projects/:projectId/activities/:activityId (e2e)', () => {
  let projectsApp: ProjectsApp;
  let projectId: string;
  let activityId: string;

  function renameActivity(body: object) {
    return request(projectsApp.app.getHttpServer())
      .patch(`/projects/${projectId}/activities/${activityId}`)
      .send(body);
  }

  beforeAll(async () => {
    projectsApp = await startProjectsApp();
    const project = await saveProjectWithActivity(projectsApp, [
      { percentComplete: 10, actualCost: 1000, recordedAt: RECORDED_AT },
    ]);
    projectId = project.id;
    activityId = project.activities[0].id;
  });

  afterAll(async () => {
    await projectsApp.repository.delete(projectId);
    await projectsApp.app.close();
  });

  it('answers 204 and changes only the name of the activity', async () => {
    const response = await renameActivity({ name: NEW_NAME });

    expect(response.status).toBe(204);
    expect(response.text).toBe('');

    const project = await projectsApp.repository.getById(projectId);
    const [activity] = project.activities;
    expect(activity.name).toBe(NEW_NAME);
    expect(activity.bac).toBe(ACTIVITY_BAC);
    expect(activity.startDate).toEqual(PROJECT_START);
    expect(activity.endDate).toEqual(PROJECT_END);
  });

  it('answers 400 when the body sends a field other than the name', async () => {
    const response = await renameActivity({ name: NEW_NAME, bac: 20000 });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      statusCode: 400,
      message: 'Validation failed',
      errors: [{ field: '', message: 'Unknown fields are not allowed: bac' }],
    });
  });
});

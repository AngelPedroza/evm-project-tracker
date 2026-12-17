import request from 'supertest';
import {
  saveProjectWithActivity,
  startProjectsApp,
  type ProjectsApp,
} from '../../../../support/projects-app.js';

const RECORDED_AT = new Date('2026-11-20T09:00:00.000Z');

describe('DELETE /projects/:projectId/activities/:activityId (e2e)', () => {
  let projectsApp: ProjectsApp;
  let projectId: string;
  let activityId: string;

  function deleteActivity(id: string) {
    return request(projectsApp.app.getHttpServer()).delete(
      `/projects/${projectId}/activities/${id}`,
    );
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

  it('answers 204 and removes the activity from its project', async () => {
    const response = await deleteActivity(activityId);

    expect(response.status).toBe(204);
    expect(response.text).toBe('');

    const project = await projectsApp.repository.getById(projectId);
    expect(project.activities).toEqual([]);
  });

  it('answers 404 for an unknown activity', async () => {
    const response = await deleteActivity(projectsApp.idGenerator.nextId());

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      statusCode: 404,
      message: 'Activity not found',
    });
  });
});

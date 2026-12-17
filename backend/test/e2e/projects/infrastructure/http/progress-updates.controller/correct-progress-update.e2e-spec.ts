import request from 'supertest';
import {
  saveProjectWithActivity,
  startProjectsApp,
  type ProjectsApp,
} from '../../../../support/projects-app.js';

const FIRST_RECORD = {
  percentComplete: 10,
  actualCost: 1000,
  recordedAt: new Date('2026-11-20T09:00:00.000Z'),
};
const LATEST_RECORD = {
  percentComplete: 30,
  actualCost: 4000,
  recordedAt: new Date('2026-12-01T09:00:00.000Z'),
};
const CORRECTED_PROGRESS = { percentComplete: 35, actualCost: 4500 };

describe('PUT /projects/:projectId/activities/:activityId/progress-updates/:updateId (e2e)', () => {
  let projectsApp: ProjectsApp;
  let projectId: string;
  let activityId: string;
  let firstUpdateId: string;
  let latestUpdateId: string;

  function correctProgressUpdate(updateId: string) {
    return request(projectsApp.app.getHttpServer())
      .put(
        `/projects/${projectId}/activities/${activityId}/progress-updates/${updateId}`,
      )
      .send(CORRECTED_PROGRESS);
  }

  beforeAll(async () => {
    projectsApp = await startProjectsApp();
    const project = await saveProjectWithActivity(projectsApp, [
      FIRST_RECORD,
      LATEST_RECORD,
    ]);
    projectId = project.id;
    const [activity] = project.activities;
    activityId = activity.id;
    [firstUpdateId, latestUpdateId] = activity.progressUpdates.map(
      (update) => update.id,
    );
  });

  afterAll(async () => {
    await projectsApp.repository.delete(projectId);
    await projectsApp.app.close();
  });

  it('answers 204 and replaces the values of the latest record, keeping its id and date', async () => {
    const response = await correctProgressUpdate(latestUpdateId);

    expect(response.status).toBe(204);
    expect(response.text).toBe('');

    const project = await projectsApp.repository.getById(projectId);
    const [activity] = project.activities;
    expect(activity.progressUpdates).toHaveLength(2);
    expect(activity.currentProgress).toMatchObject({
      id: latestUpdateId,
      recordedAt: LATEST_RECORD.recordedAt,
      ...CORRECTED_PROGRESS,
    });
  });

  it('answers 409 when the record is not the latest one', async () => {
    const response = await correctProgressUpdate(firstUpdateId);

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      statusCode: 409,
      message: 'Only the latest progress update can be corrected',
    });
  });
});

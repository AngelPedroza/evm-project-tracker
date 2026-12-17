import request from 'supertest';
import type { CreatedId } from '../../../../../../src/projects/application/created-id.js';
import {
  saveProject,
  startProjectsApp,
  type ProjectsApp,
} from '../../../../support/projects-app.js';

const ID_FORMAT = /^[0-9a-f]{24}$/;
const VALID_BODY = {
  name: 'Projects API',
  bac: 10000,
  startDate: '2026-11-16',
  endDate: '2026-12-15',
  percentComplete: 25,
  actualCost: 2000,
};
// Dates are stored at midnight UTC.
const STORED_START = '2026-11-16T00:00:00.000Z';
const STORED_END = '2026-12-15T00:00:00.000Z';

describe('POST /projects/:projectId/activities (e2e)', () => {
  let projectsApp: ProjectsApp;
  let projectId: string;

  function createActivity(body: object) {
    return request(projectsApp.app.getHttpServer())
      .post(`/projects/${projectId}/activities`)
      .send(body);
  }

  beforeAll(async () => {
    projectsApp = await startProjectsApp();
    projectId = (await saveProject(projectsApp)).id;
  });

  afterAll(async () => {
    await projectsApp.repository.delete(projectId);
    await projectsApp.app.close();
  });

  it('answers 201 with the id and stores the activity with its first progress record', async () => {
    const response = await createActivity(VALID_BODY);

    expect(response.status).toBe(201);
    expect(Object.keys(response.body as CreatedId)).toEqual(['id']);
    const { id } = response.body as CreatedId;
    expect(id).toMatch(ID_FORMAT);

    const project = await projectsApp.repository.getById(projectId);
    const activity = project.activities.find(
      (candidate) => candidate.id === id,
    );
    expect(activity?.name).toBe(VALID_BODY.name);
    expect(activity?.bac).toBe(VALID_BODY.bac);
    expect(activity?.startDate.toISOString()).toBe(STORED_START);
    expect(activity?.endDate.toISOString()).toBe(STORED_END);
    expect(activity?.progressUpdates).toHaveLength(1);
    expect(activity?.currentProgress.percentComplete).toBe(
      VALID_BODY.percentComplete,
    );
    expect(activity?.currentProgress.actualCost).toBe(VALID_BODY.actualCost);
  });

  it('answers 400 naming each field with an invalid shape', async () => {
    const response = await createActivity({
      ...VALID_BODY,
      bac: 0,
      percentComplete: 101,
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      statusCode: 400,
      message: 'Validation failed',
      errors: [
        { field: 'bac', message: 'bac must be greater than 0' },
        {
          field: 'percentComplete',
          message: 'percentComplete must be between 0 and 100',
        },
      ],
    });
  });

  it('answers 400 when the activity falls outside the project dates', async () => {
    const response = await createActivity({
      ...VALID_BODY,
      startDate: '2026-11-01',
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      statusCode: 400,
      message: 'Validation failed',
      errors: [
        {
          field: 'startDate',
          message: 'startDate and endDate must be within the project dates',
        },
      ],
    });
  });
});

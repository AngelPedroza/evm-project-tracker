import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { setupApiDocs } from '../../../src/api-docs/setup-api-docs.js';
import { AppModule } from '../../../src/app.module.js';

describe('API docs', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication<INestApplication<App>>();
    setupApiDocs(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('serves Swagger UI at /api-docs', async () => {
    const response = await request(app.getHttpServer())
      .get('/api-docs')
      .expect(200);

    expect(response.headers['content-type']).toContain('text/html');
  });

  it('serves the contract from docs/openapi.yaml, with every endpoint', async () => {
    const response = await request(app.getHttpServer())
      .get('/api-docs-json')
      .expect(200);

    expect(response.body.openapi).toBe('3.0.3');
    expect(response.body.info.title).toBe('EVM Project Tracker API');
    expect(Object.keys(response.body.paths)).toEqual([
      '/projects',
      '/projects/{projectId}',
      '/projects/{projectId}/planned-value-curve',
      '/projects/{projectId}/activities',
      '/projects/{projectId}/activities/{activityId}',
      '/projects/{projectId}/activities/{activityId}/progress-updates',
      '/projects/{projectId}/activities/{activityId}/progress-updates/{updateId}',
    ]);
  });
});

import { Body, Controller, Get, Post } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { z } from 'zod';
import { ConcurrencyConflict } from '../../../../../src/projects/application/errors.js';
import {
  NotLatestProgressUpdate,
  ProjectNotFound,
} from '../../../../../src/projects/domain/errors.js';
import { httpProviders } from '../../../../../src/projects/infrastructure/http/http.providers.js';

const SAMPLE_ID = '665f1c2e9b1d4a0012ab34cd';

const sampleBodySchema = z.object({
  name: z.string().min(1, 'name should not be empty'),
  budget: z.object({ amount: z.number('amount must be a number') }),
});

@Controller('samples')
class SampleController {
  @Get('missing-project')
  missingProject(): never {
    throw new ProjectNotFound(SAMPLE_ID);
  }

  @Get('not-latest')
  notLatest(): never {
    throw new NotLatestProgressUpdate(SAMPLE_ID);
  }

  @Get('conflict')
  conflict(): never {
    throw new ConcurrencyConflict(SAMPLE_ID);
  }

  @Post()
  create(
    @Body({ schema: sampleBodySchema }) body: z.infer<typeof sampleBodySchema>,
  ) {
    return body;
  }
}

describe('HTTP errors (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      controllers: [SampleController],
      providers: [...httpProviders],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('answers 404 with the error body when a project is not found', async () => {
    const response = await request(app.getHttpServer()).get(
      '/samples/missing-project',
    );

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      statusCode: 404,
      message: 'Project not found',
    });
  });

  it('answers 409 when the progress update is not the latest one', async () => {
    const response = await request(app.getHttpServer()).get(
      '/samples/not-latest',
    );

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      statusCode: 409,
      message: 'Only the latest progress update can be corrected',
    });
  });

  it('answers 409 when another request changed the project first', async () => {
    const response = await request(app.getHttpServer()).get(
      '/samples/conflict',
    );

    expect(response.status).toBe(409);
    expect(response.body).toMatchObject({
      statusCode: 409,
      message:
        'The project was changed by another request. Reload it and try again',
    });
  });

  it('answers 400 with one entry per invalid field of the body', async () => {
    const response = await request(app.getHttpServer())
      .post('/samples')
      .send({ name: '', budget: { amount: 'ten' } });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      statusCode: 400,
      message: 'Validation failed',
      errors: [
        { field: 'name', message: 'name should not be empty' },
        { field: 'budget.amount', message: 'amount must be a number' },
      ],
    });
  });
});

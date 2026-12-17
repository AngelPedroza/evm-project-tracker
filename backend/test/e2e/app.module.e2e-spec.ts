import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
import { Connection, ConnectionStates } from 'mongoose';
import { AppModule } from '../../src/app.module.js';

const TEST_DATABASE_NAME = 'evm_project_tracker_test';

describe('Application (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('starts and connects to the test database', () => {
    const connection = app.get<Connection>(getConnectionToken());

    expect(connection.readyState).toBe(ConnectionStates.connected);
    expect(connection.name).toBe(TEST_DATABASE_NAME);
  });
});

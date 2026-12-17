import { describe, expect, it } from 'vitest';
import { InvalidDateRange } from '../../../../../src/projects/domain/errors.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import {
  PROJECT_END,
  PROJECT_START,
  buildProjectWithOneActivity,
} from '../../../support/project.fixture.js';
import { UpdateProjectUseCase } from '../../../../../src/projects/application/use-cases/update-project.use-case.js';

const PROJECT_ID = 'project-1';
const FIXTURE_NAME = 'Customer portal';
const NEW_NAME = 'Customer portal v2';
const NEW_START = new Date('2026-11-01T00:00:00.000Z');
const NEW_END = new Date('2027-02-26T00:00:00.000Z');

async function buildRepository(): Promise<InMemoryProjectRepository> {
  const repository = new InMemoryProjectRepository();
  await repository.save(buildProjectWithOneActivity(PROJECT_ID));
  return repository;
}

describe('UpdateProjectUseCase', () => {
  it('stores the new name and dates of the project', async () => {
    const repository = await buildRepository();

    await new UpdateProjectUseCase(repository).execute(PROJECT_ID, {
      name: NEW_NAME,
      startDate: NEW_START,
      endDate: NEW_END,
    });

    const stored = await repository.getById(PROJECT_ID);
    expect(stored.name).toBe(NEW_NAME);
    expect(stored.startDate).toEqual(NEW_START);
    expect(stored.endDate).toEqual(NEW_END);
  });

  it('rejects an end date before the start date and changes nothing', async () => {
    const repository = await buildRepository();

    await expect(
      new UpdateProjectUseCase(repository).execute(PROJECT_ID, {
        name: NEW_NAME,
        startDate: NEW_END,
        endDate: NEW_START,
      }),
    ).rejects.toBeInstanceOf(InvalidDateRange);
    const stored = await repository.getById(PROJECT_ID);
    expect(stored.name).toBe(FIXTURE_NAME);
    expect(stored.startDate).toEqual(PROJECT_START);
    expect(stored.endDate).toEqual(PROJECT_END);
  });
});

import { describe, expect, it } from 'vitest';
import { InvalidDateRange } from '../../../../../src/projects/domain/errors.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { SequentialIdGenerator } from '../../../support/sequential-id-generator.js';
import { CreateProjectUseCase } from '../../../../../src/projects/application/use-cases/create-project.use-case.js';

const PROJECT_NAME = 'Customer portal';
const START_DATE = new Date('2026-11-16T00:00:00.000Z');
const END_DATE = new Date('2027-01-15T00:00:00.000Z');
const FIRST_GENERATED_ID = 'id-1';

function buildUseCase(
  repository: InMemoryProjectRepository,
): CreateProjectUseCase {
  return new CreateProjectUseCase(repository, new SequentialIdGenerator());
}

describe('CreateProjectUseCase', () => {
  it('stores a project without activities and returns its generated id', async () => {
    const repository = new InMemoryProjectRepository();

    const created = await buildUseCase(repository).execute({
      name: PROJECT_NAME,
      startDate: START_DATE,
      endDate: END_DATE,
    });

    expect(created).toEqual({ id: FIRST_GENERATED_ID });
    const stored = await repository.getById(FIRST_GENERATED_ID);
    expect(stored.name).toBe(PROJECT_NAME);
    expect(stored.startDate).toEqual(START_DATE);
    expect(stored.endDate).toEqual(END_DATE);
    expect(stored.activities).toEqual([]);
  });

  it('rejects an end date before the start date and stores nothing', async () => {
    const repository = new InMemoryProjectRepository();

    await expect(
      buildUseCase(repository).execute({
        name: PROJECT_NAME,
        startDate: END_DATE,
        endDate: START_DATE,
      }),
    ).rejects.toBeInstanceOf(InvalidDateRange);
    expect(await repository.findAll()).toEqual([]);
  });
});

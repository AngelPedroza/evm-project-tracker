import { describe, expect, it } from 'vitest';
import { ProjectNotFound } from '../../../src/projects/domain/errors.js';
import { Project } from '../../../src/projects/domain/project.js';
import { ConcurrencyConflict } from '../../../src/projects/application/errors.js';
import { InMemoryProjectRepository } from './in-memory-project-repository.js';

const PROJECT_ID = 'project-1';
const PROJECT_NAME = 'Warehouse migration';
const START_DATE = new Date('2026-01-01T00:00:00.000Z');
const END_DATE = new Date('2026-03-01T00:00:00.000Z');

function buildProject(): Project {
  return new Project({
    id: PROJECT_ID,
    name: PROJECT_NAME,
    startDate: START_DATE,
    endDate: END_DATE,
  });
}

describe('InMemoryProjectRepository', () => {
  it('returns a saved project by its id', async () => {
    const repository = new InMemoryProjectRepository();
    await repository.save(buildProject());

    const found = await repository.getById(PROJECT_ID);

    expect(found.id).toBe(PROJECT_ID);
    expect(found.name).toBe(PROJECT_NAME);
    expect(found.startDate).toEqual(START_DATE);
    expect(found.endDate).toEqual(END_DATE);
  });

  it('throws ProjectNotFound for an unknown id', async () => {
    const repository = new InMemoryProjectRepository();

    await expect(repository.getById('unknown')).rejects.toBeInstanceOf(
      ProjectNotFound,
    );
  });

  it('throws ConcurrencyConflict when a second stale copy is saved', async () => {
    const repository = new InMemoryProjectRepository();
    await repository.save(buildProject());
    const firstCopy = await repository.getById(PROJECT_ID);
    const secondCopy = await repository.getById(PROJECT_ID);
    firstCopy.reschedule('First rename', START_DATE, END_DATE);
    secondCopy.reschedule('Second rename', START_DATE, END_DATE);
    await repository.save(firstCopy);

    await expect(repository.save(secondCopy)).rejects.toBeInstanceOf(
      ConcurrencyConflict,
    );
    expect((await repository.getById(PROJECT_ID)).name).toBe('First rename');
  });
});

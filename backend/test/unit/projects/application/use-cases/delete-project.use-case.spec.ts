import { describe, expect, it } from 'vitest';
import { ProjectNotFound } from '../../../../../src/projects/domain/errors.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { buildProjectWithOneActivity } from '../../../support/project.fixture.js';
import { DeleteProjectUseCase } from '../../../../../src/projects/application/use-cases/delete-project.use-case.js';

const PROJECT_ID = 'project-1';

async function buildRepository(): Promise<InMemoryProjectRepository> {
  const repository = new InMemoryProjectRepository();
  await repository.save(buildProjectWithOneActivity(PROJECT_ID));
  return repository;
}

describe('DeleteProjectUseCase', () => {
  it('removes the project with its activities', async () => {
    const repository = await buildRepository();

    await new DeleteProjectUseCase(repository).execute(PROJECT_ID);

    expect(await repository.findAll()).toEqual([]);
  });

  it('rejects an unknown project with ProjectNotFound', async () => {
    const repository = await buildRepository();

    await expect(
      new DeleteProjectUseCase(repository).execute('unknown'),
    ).rejects.toBeInstanceOf(ProjectNotFound);
  });
});

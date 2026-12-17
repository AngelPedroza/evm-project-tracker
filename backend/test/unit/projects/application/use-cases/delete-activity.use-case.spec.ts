import { describe, expect, it } from 'vitest';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { buildProjectWithOneActivity } from '../../../support/project.fixture.js';
import { DeleteActivityUseCase } from '../../../../../src/projects/application/use-cases/delete-activity.use-case.js';

const PROJECT_ID = 'project-1';
const ACTIVITY_ID = `${PROJECT_ID}-activity`;

describe('DeleteActivityUseCase', () => {
  it('removes the activity and keeps the project', async () => {
    const repository = new InMemoryProjectRepository();
    await repository.save(buildProjectWithOneActivity(PROJECT_ID));

    await new DeleteActivityUseCase(repository).execute(
      PROJECT_ID,
      ACTIVITY_ID,
    );

    const stored = await repository.getById(PROJECT_ID);
    expect(stored.id).toBe(PROJECT_ID);
    expect(stored.activities).toEqual([]);
  });
});

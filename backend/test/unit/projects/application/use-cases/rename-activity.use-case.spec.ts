import { describe, expect, it } from 'vitest';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { buildProjectWithOneActivity } from '../../../support/project.fixture.js';
import { RenameActivityUseCase } from '../../../../../src/projects/application/use-cases/rename-activity.use-case.js';

const PROJECT_ID = 'project-1';
const ACTIVITY_ID = `${PROJECT_ID}-activity`;
const NEW_NAME = 'Projects and activities API';

describe('RenameActivityUseCase', () => {
  it('stores the new name of the activity', async () => {
    const repository = new InMemoryProjectRepository();
    await repository.save(buildProjectWithOneActivity(PROJECT_ID));

    await new RenameActivityUseCase(repository).execute(
      PROJECT_ID,
      ACTIVITY_ID,
      { name: NEW_NAME },
    );

    const [activity] = (await repository.getById(PROJECT_ID)).activities;
    expect(activity.id).toBe(ACTIVITY_ID);
    expect(activity.name).toBe(NEW_NAME);
  });
});

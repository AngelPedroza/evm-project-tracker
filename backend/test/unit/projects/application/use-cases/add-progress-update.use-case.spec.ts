import { describe, expect, it, vi } from 'vitest';
import { ProgressUpdate } from '../../../../../src/projects/domain/progress-update.js';
import { ConcurrencyConflict } from '../../../../../src/projects/application/errors.js';
import { FixedClock } from '../../../support/fixed-clock.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { buildProjectWithOneActivity } from '../../../support/project.fixture.js';
import { SequentialIdGenerator } from '../../../support/sequential-id-generator.js';
import {
  AddProgressUpdateUseCase,
  type ProgressInput,
} from '../../../../../src/projects/application/use-cases/add-progress-update.use-case.js';

const PROJECT_ID = 'project-1';
const ACTIVITY_ID = `${PROJECT_ID}-activity`;
const FIXTURE_UPDATE_ID = `${PROJECT_ID}-update`;
const NOW = new Date('2026-12-16T15:00:00.000Z');
const NEW_UPDATE_ID = 'id-1';
const NEW_PROGRESS: ProgressInput = { percentComplete: 55, actualCost: 7000 };

async function buildRepository(): Promise<InMemoryProjectRepository> {
  const repository = new InMemoryProjectRepository();
  await repository.save(buildProjectWithOneActivity(PROJECT_ID));
  return repository;
}

function buildUseCase(
  repository: InMemoryProjectRepository,
): AddProgressUpdateUseCase {
  return new AddProgressUpdateUseCase(
    repository,
    new SequentialIdGenerator(),
    new FixedClock(NOW),
  );
}

describe('AddProgressUpdateUseCase', () => {
  it('appends a progress update recorded now and returns its id', async () => {
    const repository = await buildRepository();

    const created = await buildUseCase(repository).execute(
      PROJECT_ID,
      ACTIVITY_ID,
      NEW_PROGRESS,
    );

    expect(created).toEqual({ id: NEW_UPDATE_ID });
    const [activity] = (await repository.getById(PROJECT_ID)).activities;
    expect(activity.progressUpdates.map((update) => update.id)).toEqual([
      FIXTURE_UPDATE_ID,
      NEW_UPDATE_ID,
    ]);
    expect(activity.currentProgress).toEqual(
      new ProgressUpdate(
        NEW_UPDATE_ID,
        NEW_PROGRESS.percentComplete,
        NEW_PROGRESS.actualCost,
        NOW,
      ),
    );
  });

  it('lets a version conflict on save propagate without retrying', async () => {
    const repository = await buildRepository();
    const save = vi
      .spyOn(repository, 'save')
      .mockRejectedValue(new ConcurrencyConflict(PROJECT_ID));

    await expect(
      buildUseCase(repository).execute(PROJECT_ID, ACTIVITY_ID, NEW_PROGRESS),
    ).rejects.toBeInstanceOf(ConcurrencyConflict);
    expect(save).toHaveBeenCalledTimes(1);
  });
});

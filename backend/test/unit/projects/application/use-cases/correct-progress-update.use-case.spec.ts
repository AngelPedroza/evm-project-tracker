import { describe, expect, it } from 'vitest';
import { NotLatestProgressUpdate } from '../../../../../src/projects/domain/errors.js';
import { ProgressUpdate } from '../../../../../src/projects/domain/progress-update.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { buildProjectWithOneActivity } from '../../../support/project.fixture.js';
import type { ProgressInput } from '../../../../../src/projects/application/use-cases/add-progress-update.use-case.js';
import { CorrectProgressUpdateUseCase } from '../../../../../src/projects/application/use-cases/correct-progress-update.use-case.js';

const PROJECT_ID = 'project-1';
const ACTIVITY_ID = `${PROJECT_ID}-activity`;
const FIRST_UPDATE_ID = `${PROJECT_ID}-update`;
const LATEST_UPDATE_ID = 'update-2';
const LATEST_RECORDED_AT = new Date('2026-12-15T10:00:00.000Z');
const CORRECTED_PROGRESS: ProgressInput = {
  percentComplete: 45,
  actualCost: 6200,
};

/** The fixture project with a second, latest progress update: 50 % and 6500. */
async function buildRepository(): Promise<InMemoryProjectRepository> {
  const project = buildProjectWithOneActivity(PROJECT_ID);
  project.recordProgress(
    ACTIVITY_ID,
    new ProgressUpdate(LATEST_UPDATE_ID, 50, 6500, LATEST_RECORDED_AT),
  );
  const repository = new InMemoryProjectRepository();
  await repository.save(project);
  return repository;
}

describe('CorrectProgressUpdateUseCase', () => {
  it('replaces the values of the latest update and keeps its id and date', async () => {
    const repository = await buildRepository();

    await new CorrectProgressUpdateUseCase(repository).execute(
      PROJECT_ID,
      ACTIVITY_ID,
      LATEST_UPDATE_ID,
      CORRECTED_PROGRESS,
    );

    const [activity] = (await repository.getById(PROJECT_ID)).activities;
    expect(activity.progressUpdates).toHaveLength(2);
    expect(activity.currentProgress).toEqual(
      new ProgressUpdate(
        LATEST_UPDATE_ID,
        CORRECTED_PROGRESS.percentComplete,
        CORRECTED_PROGRESS.actualCost,
        LATEST_RECORDED_AT,
      ),
    );
  });

  it('rejects correcting an update that is not the latest', async () => {
    const repository = await buildRepository();

    await expect(
      new CorrectProgressUpdateUseCase(repository).execute(
        PROJECT_ID,
        ACTIVITY_ID,
        FIRST_UPDATE_ID,
        CORRECTED_PROGRESS,
      ),
    ).rejects.toBeInstanceOf(NotLatestProgressUpdate);
  });
});

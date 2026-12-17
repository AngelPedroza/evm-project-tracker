import { describe, expect, it } from 'vitest';
import { ActivityOutOfProjectRange } from '../../../../../src/projects/domain/errors.js';
import { ProgressUpdate } from '../../../../../src/projects/domain/progress-update.js';
import { FixedClock } from '../../../support/fixed-clock.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { buildProjectWithOneActivity } from '../../../support/project.fixture.js';
import { SequentialIdGenerator } from '../../../support/sequential-id-generator.js';
import {
  CreateActivityUseCase,
  type CreateActivityInput,
} from '../../../../../src/projects/application/use-cases/create-activity.use-case.js';

const PROJECT_ID = 'project-1';
const NOW = new Date('2026-12-16T15:00:00.000Z');
const ACTIVITY_ID = 'id-1';
const FIRST_UPDATE_ID = 'id-2';
const BEFORE_PROJECT_START = new Date('2026-11-01T00:00:00.000Z');

const NEW_ACTIVITY: CreateActivityInput = {
  name: 'Projects UI',
  bac: 5000,
  startDate: new Date('2026-12-01T00:00:00.000Z'),
  endDate: new Date('2027-01-10T00:00:00.000Z'),
  percentComplete: 10,
  actualCost: 800,
};

async function buildRepository(): Promise<InMemoryProjectRepository> {
  const repository = new InMemoryProjectRepository();
  await repository.save(buildProjectWithOneActivity(PROJECT_ID));
  return repository;
}

function buildUseCase(
  repository: InMemoryProjectRepository,
): CreateActivityUseCase {
  return new CreateActivityUseCase(
    repository,
    new SequentialIdGenerator(),
    new FixedClock(NOW),
  );
}

describe('CreateActivityUseCase', () => {
  it('adds the activity with its first progress update and returns its id', async () => {
    const repository = await buildRepository();

    const created = await buildUseCase(repository).execute(
      PROJECT_ID,
      NEW_ACTIVITY,
    );

    expect(created).toEqual({ id: ACTIVITY_ID });
    const stored = await repository.getById(PROJECT_ID);
    expect(stored.activities).toHaveLength(2);
    const activity = stored.activities[1];
    expect(activity.id).toBe(ACTIVITY_ID);
    expect(activity.name).toBe(NEW_ACTIVITY.name);
    expect(activity.bac).toBe(NEW_ACTIVITY.bac);
    expect(activity.startDate).toEqual(NEW_ACTIVITY.startDate);
    expect(activity.endDate).toEqual(NEW_ACTIVITY.endDate);
    expect(activity.progressUpdates).toEqual([
      new ProgressUpdate(
        FIRST_UPDATE_ID,
        NEW_ACTIVITY.percentComplete,
        NEW_ACTIVITY.actualCost,
        NOW,
      ),
    ]);
  });

  it('rejects an activity that starts before its project and adds nothing', async () => {
    const repository = await buildRepository();

    await expect(
      buildUseCase(repository).execute(PROJECT_ID, {
        ...NEW_ACTIVITY,
        startDate: BEFORE_PROJECT_START,
      }),
    ).rejects.toBeInstanceOf(ActivityOutOfProjectRange);
    expect((await repository.getById(PROJECT_ID)).activities).toHaveLength(1);
  });
});

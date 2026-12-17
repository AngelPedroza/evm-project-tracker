import { describe, expect, it } from 'vitest';
import { ProjectNotFound } from '../../../../../src/projects/domain/errors.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import {
  PROJECT_END,
  PROJECT_START,
  buildProjectWithOneActivity,
} from '../../../support/project.fixture.js';
import { GetPlannedValueCurveUseCase } from '../../../../../src/projects/application/use-cases/get-planned-value-curve.use-case.js';

const PROJECT_ID = 'project-1';
const DAYS_FROM_START_TO_END = 61;

async function buildUseCase(): Promise<GetPlannedValueCurveUseCase> {
  const repository = new InMemoryProjectRepository();
  await repository.save(buildProjectWithOneActivity(PROJECT_ID));
  return new GetPlannedValueCurveUseCase(repository);
}

describe('GetPlannedValueCurveUseCase', () => {
  it('returns one planned value point per day of the project', async () => {
    const useCase = await buildUseCase();

    const curve = await useCase.execute(PROJECT_ID);

    expect(curve.projectId).toBe(PROJECT_ID);
    expect(curve.bac).toBe(10000);
    expect(curve.points).toHaveLength(DAYS_FROM_START_TO_END);
    expect(curve.points[0]).toMatchObject({ date: PROJECT_START, pv: 0 });
    expect(curve.points.at(-1)).toMatchObject({ date: PROJECT_END, pv: 10000 });
  });

  it('rejects an unknown project with ProjectNotFound', async () => {
    const useCase = await buildUseCase();

    await expect(useCase.execute('unknown')).rejects.toBeInstanceOf(
      ProjectNotFound,
    );
  });
});

import { describe, expect, it } from 'vitest';
import { ProjectNotFound } from '../../../../../src/projects/domain/errors.js';
import { FixedClock } from '../../../support/fixed-clock.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { buildProjectWithOneActivity } from '../../../support/project.fixture.js';
import { GetProjectUseCase } from '../../../../../src/projects/application/use-cases/get-project.use-case.js';

const PROJECT_ID = 'project-1';
const NOW = new Date('2026-12-16T15:00:00.000Z');
const EXPECTED_CUTOFF = new Date('2026-12-16T00:00:00.000Z');
const DECIMALS = 4;

async function buildUseCase(): Promise<GetProjectUseCase> {
  const repository = new InMemoryProjectRepository();
  await repository.save(buildProjectWithOneActivity(PROJECT_ID));
  return new GetProjectUseCase(repository, new FixedClock(NOW));
}

describe('GetProjectUseCase', () => {
  it('evaluates the project at the start of the current day', async () => {
    const useCase = await buildUseCase();

    const project = await useCase.execute(PROJECT_ID);

    expect(project.id).toBe(PROJECT_ID);
    expect(project.cutoffDate).toEqual(EXPECTED_CUTOFF);
    const { metrics } = project.evaluation;
    expect(metrics.pv).toBe(5000);
    expect(metrics.ev).toBe(4000);
    expect(metrics.ac).toBe(6000);
    expect(metrics.cpi).toBeCloseTo(0.6667, DECIMALS);
    expect(metrics.spi).toBe(0.8);
  });

  it('rejects an unknown project with ProjectNotFound', async () => {
    const useCase = await buildUseCase();

    await expect(useCase.execute('unknown')).rejects.toBeInstanceOf(
      ProjectNotFound,
    );
  });
});

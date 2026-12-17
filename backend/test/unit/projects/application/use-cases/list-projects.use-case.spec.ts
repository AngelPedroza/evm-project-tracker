import { describe, expect, it } from 'vitest';
import { FixedClock } from '../../../support/fixed-clock.js';
import { InMemoryProjectRepository } from '../../../support/in-memory-project-repository.js';
import { buildProjectWithOneActivity } from '../../../support/project.fixture.js';
import { ListProjectsUseCase } from '../../../../../src/projects/application/use-cases/list-projects.use-case.js';

const FIRST_PROJECT_ID = 'project-1';
const SECOND_PROJECT_ID = 'project-2';
const NOW = new Date('2026-12-16T15:00:00.000Z');
const DECIMALS = 4;

describe('ListProjectsUseCase', () => {
  it('evaluates every stored project at the start of the current day, newest first', async () => {
    const repository = new InMemoryProjectRepository();
    await repository.save(buildProjectWithOneActivity(FIRST_PROJECT_ID));
    await repository.save(buildProjectWithOneActivity(SECOND_PROJECT_ID));
    const useCase = new ListProjectsUseCase(repository, new FixedClock(NOW));

    const projects = await useCase.execute();

    expect(projects.map((project) => project.id)).toEqual([
      SECOND_PROJECT_ID,
      FIRST_PROJECT_ID,
    ]);
    const { metrics } = projects[0].evaluation;
    expect(metrics.pv).toBe(5000);
    expect(metrics.ev).toBe(4000);
    expect(metrics.ac).toBe(6000);
    expect(metrics.cpi).toBeCloseTo(0.6667, DECIMALS);
    expect(metrics.spi).toBe(0.8);
  });
});

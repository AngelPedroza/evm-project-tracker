import { Inject, Injectable } from '@nestjs/common';
import { ProgressUpdate } from '../../domain/progress-update.js';
import { changeProject } from '../change-project.js';
import type { CreatedId } from '../created-id.js';
import { CLOCK, type Clock } from '../ports/clock.js';
import { ID_GENERATOR, type IdGenerator } from '../ports/id-generator.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

export interface ProgressInput {
  percentComplete: number;
  actualCost: number;
}

@Injectable()
export class AddProgressUpdateUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
    @Inject(ID_GENERATOR) private readonly idGenerator: IdGenerator,
    @Inject(CLOCK) private readonly clock: Clock,
  ) {}

  async execute(
    projectId: string,
    activityId: string,
    { percentComplete, actualCost }: ProgressInput,
  ): Promise<CreatedId> {
    const update = new ProgressUpdate(
      this.idGenerator.nextId(),
      percentComplete,
      actualCost,
      this.clock.now(),
    );
    await changeProject(this.repository, projectId, (project) =>
      project.recordProgress(activityId, update),
    );

    return { id: update.id };
  }
}

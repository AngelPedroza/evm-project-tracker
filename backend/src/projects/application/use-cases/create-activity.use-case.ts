import { Inject, Injectable } from '@nestjs/common';
import { Activity } from '../../domain/activity.js';
import { ProgressUpdate } from '../../domain/progress-update.js';
import { changeProject } from '../change-project.js';
import type { CreatedId } from '../created-id.js';
import { CLOCK, type Clock } from '../ports/clock.js';
import { ID_GENERATOR, type IdGenerator } from '../ports/id-generator.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

export interface CreateActivityInput {
  name: string;
  bac: number;
  startDate: Date;
  endDate: Date;
  percentComplete: number;
  actualCost: number;
}

@Injectable()
export class CreateActivityUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
    @Inject(ID_GENERATOR) private readonly idGenerator: IdGenerator,
    @Inject(CLOCK) private readonly clock: Clock,
  ) {}

  async execute(
    projectId: string,
    input: CreateActivityInput,
  ): Promise<CreatedId> {
    const activity = new Activity({
      id: this.idGenerator.nextId(),
      name: input.name,
      bac: input.bac,
      startDate: input.startDate,
      endDate: input.endDate,
      progressUpdates: [
        new ProgressUpdate(
          this.idGenerator.nextId(),
          input.percentComplete,
          input.actualCost,
          this.clock.now(),
        ),
      ],
    });
    await changeProject(this.repository, projectId, (project) =>
      project.addActivity(activity),
    );

    return { id: activity.id };
  }
}

import { Inject, Injectable } from '@nestjs/common';
import { cutoffDate } from '../cutoff-date.js';
import { evaluateAt, type EvaluatedProject } from '../evaluated-project.js';
import { CLOCK, type Clock } from '../ports/clock.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

export interface EvaluatedProjectWithCutoff extends EvaluatedProject {
  cutoffDate: Date;
}

@Injectable()
export class GetProjectUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
    @Inject(CLOCK) private readonly clock: Clock,
  ) {}

  async execute(projectId: string): Promise<EvaluatedProjectWithCutoff> {
    const project = await this.repository.getById(projectId);
    const cutoff = cutoffDate(this.clock.now());

    return { ...evaluateAt(project, cutoff), cutoffDate: cutoff };
  }
}

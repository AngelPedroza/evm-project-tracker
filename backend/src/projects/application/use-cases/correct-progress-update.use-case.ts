import { Inject, Injectable } from '@nestjs/common';
import { changeProject } from '../change-project.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';
import type { ProgressInput } from './add-progress-update.use-case.js';

@Injectable()
export class CorrectProgressUpdateUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
  ) {}

  async execute(
    projectId: string,
    activityId: string,
    updateId: string,
    { percentComplete, actualCost }: ProgressInput,
  ): Promise<void> {
    await changeProject(this.repository, projectId, (project) =>
      project.correctLastProgress(
        activityId,
        updateId,
        percentComplete,
        actualCost,
      ),
    );
  }
}

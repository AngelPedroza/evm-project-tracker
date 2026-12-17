import { Inject, Injectable } from '@nestjs/common';
import { changeProject } from '../change-project.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

@Injectable()
export class DeleteActivityUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
  ) {}

  async execute(projectId: string, activityId: string): Promise<void> {
    await changeProject(this.repository, projectId, (project) =>
      project.removeActivity(activityId),
    );
  }
}

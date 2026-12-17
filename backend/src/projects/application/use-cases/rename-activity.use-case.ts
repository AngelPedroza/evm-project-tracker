import { Inject, Injectable } from '@nestjs/common';
import { changeProject } from '../change-project.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

export interface RenameActivityInput {
  name: string;
}

@Injectable()
export class RenameActivityUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
  ) {}

  async execute(
    projectId: string,
    activityId: string,
    { name }: RenameActivityInput,
  ): Promise<void> {
    await changeProject(this.repository, projectId, (project) =>
      project.renameActivity(activityId, name),
    );
  }
}

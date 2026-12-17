import { Inject, Injectable } from '@nestjs/common';
import { changeProject } from '../change-project.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';
import type { ProjectInput } from './create-project.use-case.js';

@Injectable()
export class UpdateProjectUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
  ) {}

  async execute(
    projectId: string,
    { name, startDate, endDate }: ProjectInput,
  ): Promise<void> {
    await changeProject(this.repository, projectId, (project) =>
      project.reschedule(name, startDate, endDate),
    );
  }
}

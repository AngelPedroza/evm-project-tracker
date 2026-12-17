import { Inject, Injectable } from '@nestjs/common';
import { cutoffDate } from '../cutoff-date.js';
import { evaluateAt, type EvaluatedProject } from '../evaluated-project.js';
import { CLOCK, type Clock } from '../ports/clock.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

@Injectable()
export class ListProjectsUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
    @Inject(CLOCK) private readonly clock: Clock,
  ) {}

  async execute(): Promise<EvaluatedProject[]> {
    const projects = await this.repository.findAll();
    const cutoff = cutoffDate(this.clock.now());

    return projects.map((project) => evaluateAt(project, cutoff));
  }
}

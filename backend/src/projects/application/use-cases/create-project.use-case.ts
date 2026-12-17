import { Inject, Injectable } from '@nestjs/common';
import { Project } from '../../domain/project.js';
import type { CreatedId } from '../created-id.js';
import { ID_GENERATOR, type IdGenerator } from '../ports/id-generator.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

export interface ProjectInput {
  name: string;
  startDate: Date;
  endDate: Date;
}

@Injectable()
export class CreateProjectUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
    @Inject(ID_GENERATOR) private readonly idGenerator: IdGenerator,
  ) {}

  async execute(input: ProjectInput): Promise<CreatedId> {
    const project = new Project({ id: this.idGenerator.nextId(), ...input });
    await this.repository.save(project);

    return { id: project.id };
  }
}

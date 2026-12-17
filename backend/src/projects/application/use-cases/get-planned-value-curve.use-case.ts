import { Inject, Injectable } from '@nestjs/common';
import type { PlannedValueCurve } from '../../domain/evm/planned-value-curve.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

export interface ProjectPlannedValueCurve extends PlannedValueCurve {
  projectId: string;
  startDate: Date;
  endDate: Date;
}

@Injectable()
export class GetPlannedValueCurveUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly repository: ProjectRepository,
  ) {}

  async execute(projectId: string): Promise<ProjectPlannedValueCurve> {
    const project = await this.repository.getById(projectId);

    return {
      projectId: project.id,
      startDate: project.startDate,
      endDate: project.endDate,
      ...project.plannedValueCurve(),
    };
  }
}

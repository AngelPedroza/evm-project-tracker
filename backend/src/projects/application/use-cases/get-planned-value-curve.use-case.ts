import { Inject, Injectable } from '@nestjs/common';
import type { PlannedValuePoint } from '../../domain/evm/planned-value-curve.js';
import {
  PROJECT_REPOSITORY,
  type ProjectRepository,
} from '../ports/project-repository.js';

export interface ProjectPlannedValueCurve {
  projectId: string;
  startDate: Date;
  endDate: Date;
  points: PlannedValuePoint[];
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
      points: project.plannedValueCurve(),
    };
  }
}

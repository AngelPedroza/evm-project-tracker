import { Controller, Get, Param } from '@nestjs/common';
import { GetPlannedValueCurveUseCase } from '../../application/use-cases/get-planned-value-curve.use-case.js';
import { ListProjectsUseCase } from '../../application/use-cases/list-projects.use-case.js';
import {
  presentPlannedValueCurve,
  type PlannedValueCurveResponse,
} from './presenters/planned-value-curve.presenter.js';
import {
  presentProjectSummary,
  type ProjectSummaryResponse,
} from './presenters/project-summary.presenter.js';
import { projectIdPipe } from './route-id.pipe.js';

@Controller('projects')
export class ProjectsController {
  constructor(
    private readonly listProjectsUseCase: ListProjectsUseCase,
    private readonly getPlannedValueCurveUseCase: GetPlannedValueCurveUseCase,
  ) {}

  @Get()
  async listProjects(): Promise<ProjectSummaryResponse[]> {
    const projects = await this.listProjectsUseCase.execute();
    return projects.map(presentProjectSummary);
  }

  @Get(':projectId/planned-value-curve')
  async getPlannedValueCurve(
    @Param('projectId', projectIdPipe) projectId: string,
  ): Promise<PlannedValueCurveResponse> {
    const curve = await this.getPlannedValueCurveUseCase.execute(projectId);
    return presentPlannedValueCurve(curve);
  }
}

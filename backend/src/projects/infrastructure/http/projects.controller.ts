import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import type { CreatedId } from '../../application/created-id.js';
import { CreateProjectUseCase } from '../../application/use-cases/create-project.use-case.js';
import { DeleteProjectUseCase } from '../../application/use-cases/delete-project.use-case.js';
import { GetPlannedValueCurveUseCase } from '../../application/use-cases/get-planned-value-curve.use-case.js';
import { GetProjectUseCase } from '../../application/use-cases/get-project.use-case.js';
import { ListProjectsUseCase } from '../../application/use-cases/list-projects.use-case.js';
import { UpdateProjectUseCase } from '../../application/use-cases/update-project.use-case.js';
import {
  projectInputSchema,
  type ProjectInputBody,
} from './dto/project-input.schema.js';
import {
  presentPlannedValueCurve,
  type PlannedValueCurveResponse,
} from './presenters/planned-value-curve.presenter.js';
import {
  presentProjectDetail,
  type ProjectDetailResponse,
} from './presenters/project-detail.presenter.js';
import {
  presentProjectSummary,
  type ProjectSummaryResponse,
} from './presenters/project-summary.presenter.js';
import { projectIdPipe } from './route-id.pipe.js';

@Controller('projects')
export class ProjectsController {
  constructor(
    private readonly listProjectsUseCase: ListProjectsUseCase,
    private readonly getProjectUseCase: GetProjectUseCase,
    private readonly getPlannedValueCurveUseCase: GetPlannedValueCurveUseCase,
    private readonly createProjectUseCase: CreateProjectUseCase,
    private readonly updateProjectUseCase: UpdateProjectUseCase,
    private readonly deleteProjectUseCase: DeleteProjectUseCase,
  ) {}

  @Get()
  async listProjects(): Promise<ProjectSummaryResponse[]> {
    const projects = await this.listProjectsUseCase.execute();
    return projects.map(presentProjectSummary);
  }

  @Post()
  createProject(
    @Body({ schema: projectInputSchema }) input: ProjectInputBody,
  ): Promise<CreatedId> {
    return this.createProjectUseCase.execute(input);
  }

  @Get(':projectId')
  async getProject(
    @Param('projectId', projectIdPipe) projectId: string,
  ): Promise<ProjectDetailResponse> {
    const project = await this.getProjectUseCase.execute(projectId);
    return presentProjectDetail(project);
  }

  @Put(':projectId')
  @HttpCode(HttpStatus.NO_CONTENT)
  updateProject(
    @Param('projectId', projectIdPipe) projectId: string,
    @Body({ schema: projectInputSchema }) input: ProjectInputBody,
  ): Promise<void> {
    return this.updateProjectUseCase.execute(projectId, input);
  }

  @Delete(':projectId')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteProject(
    @Param('projectId', projectIdPipe) projectId: string,
  ): Promise<void> {
    return this.deleteProjectUseCase.execute(projectId);
  }

  @Get(':projectId/planned-value-curve')
  async getPlannedValueCurve(
    @Param('projectId', projectIdPipe) projectId: string,
  ): Promise<PlannedValueCurveResponse> {
    const curve = await this.getPlannedValueCurveUseCase.execute(projectId);
    return presentPlannedValueCurve(curve);
  }
}

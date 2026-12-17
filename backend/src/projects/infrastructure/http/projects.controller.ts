import { Controller, Get } from '@nestjs/common';
import { ListProjectsUseCase } from '../../application/use-cases/list-projects.use-case.js';
import {
  presentProjectSummary,
  type ProjectSummaryResponse,
} from './presenters/project-summary.presenter.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly listProjectsUseCase: ListProjectsUseCase) {}

  @Get()
  async listProjects(): Promise<ProjectSummaryResponse[]> {
    const projects = await this.listProjectsUseCase.execute();
    return projects.map(presentProjectSummary);
  }
}

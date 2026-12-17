import { Body, Controller, Param, Post } from '@nestjs/common';
import type { CreatedId } from '../../application/created-id.js';
import { CreateActivityUseCase } from '../../application/use-cases/create-activity.use-case.js';
import {
  activityInputSchema,
  type ActivityInputDto,
} from './dto/activity-input.schema.js';
import { projectIdPipe } from './route-id.pipe.js';

@Controller('projects/:projectId/activities')
export class ActivitiesController {
  constructor(private readonly createActivityUseCase: CreateActivityUseCase) {}

  @Post()
  createActivity(
    @Param('projectId', projectIdPipe) projectId: string,
    @Body({ schema: activityInputSchema }) input: ActivityInputDto,
  ): Promise<CreatedId> {
    return this.createActivityUseCase.execute(projectId, input);
  }
}

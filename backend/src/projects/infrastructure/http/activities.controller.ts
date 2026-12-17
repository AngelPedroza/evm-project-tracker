import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import type { CreatedId } from '../../application/created-id.js';
import { CreateActivityUseCase } from '../../application/use-cases/create-activity.use-case.js';
import { DeleteActivityUseCase } from '../../application/use-cases/delete-activity.use-case.js';
import { RenameActivityUseCase } from '../../application/use-cases/rename-activity.use-case.js';
import {
  activityInputSchema,
  type ActivityInputDto,
} from './dto/activity-input.schema.js';
import {
  activityRenameInputSchema,
  type ActivityRenameInputDto,
} from './dto/activity-rename-input.schema.js';
import { activityIdPipe, projectIdPipe } from './route-id.pipe.js';

@Controller('projects/:projectId/activities')
export class ActivitiesController {
  constructor(
    private readonly createActivityUseCase: CreateActivityUseCase,
    private readonly renameActivityUseCase: RenameActivityUseCase,
    private readonly deleteActivityUseCase: DeleteActivityUseCase,
  ) {}

  @Post()
  createActivity(
    @Param('projectId', projectIdPipe) projectId: string,
    @Body({ schema: activityInputSchema }) input: ActivityInputDto,
  ): Promise<CreatedId> {
    return this.createActivityUseCase.execute(projectId, input);
  }

  @Patch(':activityId')
  @HttpCode(HttpStatus.NO_CONTENT)
  renameActivity(
    @Param('projectId', projectIdPipe) projectId: string,
    @Param('activityId', activityIdPipe) activityId: string,
    @Body({ schema: activityRenameInputSchema }) input: ActivityRenameInputDto,
  ): Promise<void> {
    return this.renameActivityUseCase.execute(projectId, activityId, input);
  }

  @Delete(':activityId')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteActivity(
    @Param('projectId', projectIdPipe) projectId: string,
    @Param('activityId', activityIdPipe) activityId: string,
  ): Promise<void> {
    return this.deleteActivityUseCase.execute(projectId, activityId);
  }
}

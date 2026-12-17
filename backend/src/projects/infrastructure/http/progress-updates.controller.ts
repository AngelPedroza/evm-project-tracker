import { Body, Controller, Param, Post } from '@nestjs/common';
import type { CreatedId } from '../../application/created-id.js';
import { AddProgressUpdateUseCase } from '../../application/use-cases/add-progress-update.use-case.js';
import {
  progressInputSchema,
  type ProgressInputDto,
} from './dto/progress-input.schema.js';
import { activityIdPipe, projectIdPipe } from './route-id.pipe.js';

@Controller('projects/:projectId/activities/:activityId/progress-updates')
export class ProgressUpdatesController {
  constructor(
    private readonly addProgressUpdateUseCase: AddProgressUpdateUseCase,
  ) {}

  @Post()
  addProgressUpdate(
    @Param('projectId', projectIdPipe) projectId: string,
    @Param('activityId', activityIdPipe) activityId: string,
    @Body({ schema: progressInputSchema }) input: ProgressInputDto,
  ): Promise<CreatedId> {
    return this.addProgressUpdateUseCase.execute(projectId, activityId, input);
  }
}

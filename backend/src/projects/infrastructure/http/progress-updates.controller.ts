import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import type { CreatedId } from '../../application/created-id.js';
import { AddProgressUpdateUseCase } from '../../application/use-cases/add-progress-update.use-case.js';
import { CorrectProgressUpdateUseCase } from '../../application/use-cases/correct-progress-update.use-case.js';
import {
  progressInputSchema,
  type ProgressInputDto,
} from './dto/progress-input.schema.js';
import {
  activityIdPipe,
  progressUpdateIdPipe,
  projectIdPipe,
} from './route-id.pipe.js';

@Controller('projects/:projectId/activities/:activityId/progress-updates')
export class ProgressUpdatesController {
  constructor(
    private readonly addProgressUpdateUseCase: AddProgressUpdateUseCase,
    private readonly correctProgressUpdateUseCase: CorrectProgressUpdateUseCase,
  ) {}

  @Post()
  addProgressUpdate(
    @Param('projectId', projectIdPipe) projectId: string,
    @Param('activityId', activityIdPipe) activityId: string,
    @Body({ schema: progressInputSchema }) input: ProgressInputDto,
  ): Promise<CreatedId> {
    return this.addProgressUpdateUseCase.execute(projectId, activityId, input);
  }

  @Put(':updateId')
  @HttpCode(HttpStatus.NO_CONTENT)
  correctProgressUpdate(
    @Param('projectId', projectIdPipe) projectId: string,
    @Param('activityId', activityIdPipe) activityId: string,
    @Param('updateId', progressUpdateIdPipe) updateId: string,
    @Body({ schema: progressInputSchema }) input: ProgressInputDto,
  ): Promise<void> {
    return this.correctProgressUpdateUseCase.execute(
      projectId,
      activityId,
      updateId,
      input,
    );
  }
}

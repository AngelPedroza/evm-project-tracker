import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CLOCK } from './application/ports/clock.js';
import { ID_GENERATOR } from './application/ports/id-generator.js';
import { PROJECT_REPOSITORY } from './application/ports/project-repository.js';
import { AddProgressUpdateUseCase } from './application/use-cases/add-progress-update.use-case.js';
import { CorrectProgressUpdateUseCase } from './application/use-cases/correct-progress-update.use-case.js';
import { CreateActivityUseCase } from './application/use-cases/create-activity.use-case.js';
import { CreateProjectUseCase } from './application/use-cases/create-project.use-case.js';
import { DeleteActivityUseCase } from './application/use-cases/delete-activity.use-case.js';
import { DeleteProjectUseCase } from './application/use-cases/delete-project.use-case.js';
import { GetPlannedValueCurveUseCase } from './application/use-cases/get-planned-value-curve.use-case.js';
import { GetProjectUseCase } from './application/use-cases/get-project.use-case.js';
import { ListProjectsUseCase } from './application/use-cases/list-projects.use-case.js';
import { RenameActivityUseCase } from './application/use-cases/rename-activity.use-case.js';
import { UpdateProjectUseCase } from './application/use-cases/update-project.use-case.js';
import { ActivitiesController } from './infrastructure/http/activities.controller.js';
import { httpProviders } from './infrastructure/http/http.providers.js';
import { ProgressUpdatesController } from './infrastructure/http/progress-updates.controller.js';
import { ProjectsController } from './infrastructure/http/projects.controller.js';
import { ObjectIdGenerator } from './infrastructure/object-id.generator.js';
import { MongooseProjectRepository } from './infrastructure/persistence/mongoose-project.repository.js';
import {
  Project,
  ProjectSchema,
} from './infrastructure/persistence/schemas/project.schema.js';
import { SystemClock } from './infrastructure/system-clock.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Project.name, schema: ProjectSchema }]),
  ],
  controllers: [
    ProjectsController,
    ActivitiesController,
    ProgressUpdatesController,
  ],
  providers: [
    ...httpProviders,
    ListProjectsUseCase,
    GetProjectUseCase,
    GetPlannedValueCurveUseCase,
    CreateProjectUseCase,
    UpdateProjectUseCase,
    DeleteProjectUseCase,
    CreateActivityUseCase,
    RenameActivityUseCase,
    DeleteActivityUseCase,
    AddProgressUpdateUseCase,
    CorrectProgressUpdateUseCase,
    { provide: PROJECT_REPOSITORY, useClass: MongooseProjectRepository },
    { provide: ID_GENERATOR, useClass: ObjectIdGenerator },
    { provide: CLOCK, useClass: SystemClock },
  ],
  exports: [PROJECT_REPOSITORY, ID_GENERATOR, CLOCK],
})
export class ProjectsModule {}

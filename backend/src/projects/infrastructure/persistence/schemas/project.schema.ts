import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Model, Types } from 'mongoose';
import { Activity, ActivitySchema } from './activity.schema.js';
import { ProgressUpdate } from './progress-update.schema.js';

export const PROJECTS_COLLECTION = 'projects';

// The whole aggregate is one document: the project embeds its activities and
// each activity embeds its progress updates. `optimisticConcurrency` makes
// `save()` fail when the document changed since it was loaded.
@Schema({
  collection: PROJECTS_COLLECTION,
  timestamps: true,
  optimisticConcurrency: true,
})
export class Project {
  @Prop({ type: String, required: true, trim: true })
  name: string;

  @Prop({ type: Date, required: true })
  startDate: Date;

  @Prop({ type: Date, required: true })
  endDate: Date;

  @Prop({ type: [ActivitySchema], default: [] })
  activities: Activity[];
}

export const ProjectSchema = SchemaFactory.createForClass(Project);

type ActivitySubdocument = Omit<Activity, 'progressUpdates'> & {
  progressUpdates: Types.DocumentArray<ProgressUpdate>;
};

type ProjectDocumentOverride = {
  activities: Types.DocumentArray<ActivitySubdocument>;
};

export type ProjectDocument = HydratedDocument<
  Project,
  ProjectDocumentOverride
>;

// The model typed with the document it loads, so every query returns a
// ProjectDocument whose activities are a DocumentArray.
export type ProjectModel = Model<
  Project,
  object,
  object,
  object,
  ProjectDocument
>;

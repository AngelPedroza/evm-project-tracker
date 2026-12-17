import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import {
  ProgressUpdate,
  ProgressUpdateSchema,
} from './progress-update.schema.js';

// An activity embedded in its project. The BAC and the dates are its baseline:
// they are set when the activity is created and never change afterwards.
@Schema()
export class Activity {
  @Prop({ type: String, required: true, trim: true })
  name: string;

  @Prop({ type: Number, required: true, immutable: true })
  bac: number;

  @Prop({ type: Date, required: true, immutable: true })
  startDate: Date;

  @Prop({ type: Date, required: true, immutable: true })
  endDate: Date;

  @Prop({ type: [ProgressUpdateSchema], default: [] })
  progressUpdates: ProgressUpdate[];
}

export const ActivitySchema = SchemaFactory.createForClass(Activity);

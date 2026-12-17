import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

// One entry of an activity's progress history. Only the entered data is
// stored: the business rules live in the input validation, not here.
@Schema()
export class ProgressUpdate {
  @Prop({ type: Number, required: true })
  percentComplete: number;

  @Prop({ type: Number, required: true })
  actualCost: number;

  @Prop({ type: Date, required: true, immutable: true })
  recordedAt: Date;
}

export const ProgressUpdateSchema =
  SchemaFactory.createForClass(ProgressUpdate);

import { z } from 'zod';
import { dateOnlySchema } from '../date-only.js';
import {
  actualCostSchema,
  nameSchema,
  percentCompleteSchema,
  requestBody,
} from './input-fields.schema.js';

// Shape only. That the end comes after the start and that the activity falls
// within its project are rules of the aggregate, which answers them with a 400.
export const activityInputSchema = requestBody({
  name: nameSchema,
  bac: z.number('bac must be a number').positive('bac must be greater than 0'),
  startDate: dateOnlySchema,
  endDate: dateOnlySchema,
  percentComplete: percentCompleteSchema,
  actualCost: actualCostSchema,
});

export type ActivityInputDto = z.infer<typeof activityInputSchema>;

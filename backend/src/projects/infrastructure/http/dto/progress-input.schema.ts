import type { z } from 'zod';
import {
  actualCostSchema,
  percentCompleteSchema,
  requestBody,
} from './input-fields.schema.js';

export const progressInputSchema = requestBody({
  percentComplete: percentCompleteSchema,
  actualCost: actualCostSchema,
});

export type ProgressInputDto = z.infer<typeof progressInputSchema>;

import { z } from 'zod';
import { dateOnlySchema } from '../date-only.js';
import { nameSchema, requestBody } from './input-fields.schema.js';

// Validates the shape of the body only. That the end date comes after the
// start date is a rule of the project aggregate, which the API answers with 400.
export const projectInputSchema = requestBody({
  name: nameSchema,
  startDate: dateOnlySchema,
  endDate: dateOnlySchema,
});

export type ProjectInputBody = z.infer<typeof projectInputSchema>;

import { z } from 'zod';
import { dateOnlySchema } from '../date-only.js';

const NAME_TYPE_MESSAGE = 'name must be a string';
const NAME_EMPTY_MESSAGE = 'name should not be empty';

// Validates the shape of the body only. That the end date comes after the
// start date is a rule of the project aggregate, which the API answers with 400.
export const projectInputSchema = z.strictObject({
  name: z.string(NAME_TYPE_MESSAGE).trim().nonempty(NAME_EMPTY_MESSAGE),
  startDate: dateOnlySchema,
  endDate: dateOnlySchema,
});

export type ProjectInputBody = z.infer<typeof projectInputSchema>;

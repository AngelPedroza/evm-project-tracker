import type { z } from 'zod';
import { nameSchema, requestBody } from './input-fields.schema.js';

// Only the name can change: the BAC and the dates are the baseline of the
// activity, so a body that sends them is rejected as an unknown field.
export const activityRenameInputSchema = requestBody({ name: nameSchema });

export type ActivityRenameInputDto = z.infer<typeof activityRenameInputSchema>;

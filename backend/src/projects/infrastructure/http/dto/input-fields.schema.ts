import { z } from 'zod';

const MIN_PERCENT_COMPLETE = 0;
const MAX_PERCENT_COMPLETE = 100;
const PERCENT_COMPLETE_RANGE_MESSAGE = `percentComplete must be between ${MIN_PERCENT_COMPLETE} and ${MAX_PERCENT_COMPLETE}`;
const UNKNOWN_FIELDS_MESSAGE = 'Unknown fields are not allowed';
const BODY_TYPE_MESSAGE = 'body must be a JSON object';
const FIELD_LIST_SEPARATOR = ', ';

function describeBodyIssue(issue: z.core.$ZodRawIssue): string {
  return issue.code === 'unrecognized_keys'
    ? `${UNKNOWN_FIELDS_MESSAGE}: ${issue.keys.join(FIELD_LIST_SEPARATOR)}`
    : BODY_TYPE_MESSAGE;
}

/**
 * The body of a request accepts only the fields of its shape: an unknown
 * field is rejected with a 400 instead of being ignored.
 */
export function requestBody<Shape extends z.core.$ZodLooseShape>(shape: Shape) {
  return z.strictObject(shape, { error: describeBodyIssue });
}

export const nameSchema = z
  .string('name must be a string')
  .trim()
  .nonempty('name should not be empty');

export const percentCompleteSchema = z
  .number('percentComplete must be a number')
  .min(MIN_PERCENT_COMPLETE, PERCENT_COMPLETE_RANGE_MESSAGE)
  .max(MAX_PERCENT_COMPLETE, PERCENT_COMPLETE_RANGE_MESSAGE);

export const actualCostSchema = z
  .number('actualCost must be a number')
  .nonnegative('actualCost must not be negative');

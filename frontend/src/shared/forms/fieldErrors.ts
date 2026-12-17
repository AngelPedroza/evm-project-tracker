import type { FieldError } from '@/shared/api/ApiError';

/** One message per field name, as the API names the fields of the request body. */
export type FieldErrorMessages = Partial<Record<string, string>>;

/**
 * Turns the `errors` list of a 400 response into a lookup, so a form can pass
 * `messages.name` to its field. When a field has several errors, the first one is kept.
 */
export function fieldErrorsByName(errors: FieldError[]): FieldErrorMessages {
  const messages: FieldErrorMessages = {};
  for (const { field, message } of errors) {
    messages[field] ??= message;
  }
  return messages;
}

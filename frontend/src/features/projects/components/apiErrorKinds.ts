import type { ApiError } from '@/shared/api/ApiError';

const BAD_REQUEST_STATUS_CODE = 400;

/** A 400 that names the invalid fields, so each message can be shown under its field. */
export function hasFieldErrors(error: ApiError): boolean {
  return error.statusCode === BAD_REQUEST_STATUS_CODE && error.errors.length > 0;
}

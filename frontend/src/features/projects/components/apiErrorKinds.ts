import type { ApiError } from '@/shared/api/ApiError';

const BAD_REQUEST_STATUS_CODE = 400;
const NOT_FOUND_STATUS_CODE = 404;
const CONFLICT_STATUS_CODE = 409;

/** A 400 that names the invalid fields, so each message can be shown under its field. */
export function hasFieldErrors(error: ApiError): boolean {
  return error.statusCode === BAD_REQUEST_STATUS_CODE && error.errors.length > 0;
}

/** The project does not exist: it was deleted or the identifier is wrong. */
export function isNotFound(error: ApiError): boolean {
  return error.statusCode === NOT_FOUND_STATUS_CODE;
}

/** Another write changed the project first. The change was not saved. */
export function isConflict(error: ApiError): boolean {
  return error.statusCode === CONFLICT_STATUS_CODE;
}

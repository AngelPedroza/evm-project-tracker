import type { ApiError } from '@/shared/api/ApiError';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';

import { rejectedFieldMessages } from './activityFieldMessages';

const BAD_REQUEST_STATUS_CODE = 400;
export const NOT_FOUND_STATUS_CODE = 404;
const CONFLICT_STATUS_CODE = 409;

const NO_CONNECTION_MESSAGE = 'Sin conexión. Tus valores siguen aquí: inténtalo de nuevo.';
const PROJECT_CHANGED_MESSAGE =
  'El proyecto cambió mientras guardabas. Ya tienes los datos nuevos: inténtalo de nuevo.';

/** How a form shows a write the API did not accept. */
export type SaveFailure =
  /** 400: a message under each rejected field. */
  | { kind: 'invalidFields'; messages: FieldErrorMessages }
  /** 404: the project or the activity no longer exists. */
  | { kind: 'notFound' }
  /** 409: someone else saved first. The form reads the project again and the user retries. */
  | { kind: 'projectChanged' }
  | { kind: 'noConnection' }
  /** Any other error, or a 400 on a field the form does not show. */
  | { kind: 'failed' };

function invalidFieldsOrFailed(error: ApiError): SaveFailure {
  const messages = rejectedFieldMessages(error.errors);
  return Object.keys(messages).length > 0
    ? { kind: 'invalidFields', messages }
    : { kind: 'failed' };
}

export function classifySaveError(error: ApiError): SaveFailure {
  if (error.isNetworkError) {
    return { kind: 'noConnection' };
  }
  switch (error.statusCode) {
    case BAD_REQUEST_STATUS_CODE:
      return invalidFieldsOrFailed(error);
    case NOT_FOUND_STATUS_CODE:
      return { kind: 'notFound' };
    case CONFLICT_STATUS_CODE:
      return { kind: 'projectChanged' };
    default:
      return { kind: 'failed' };
  }
}

/** The failures a form shows as a toast, keeping what the user typed. */
type ToastFailureKind = Exclude<SaveFailure['kind'], 'invalidFields' | 'notFound'>;

/** The toast text of a failure. `failedMessage` names what could not be saved. */
export function failureToastMessage(kind: ToastFailureKind, failedMessage: string): string {
  switch (kind) {
    case 'projectChanged':
      return PROJECT_CHANGED_MESSAGE;
    case 'noConnection':
      return NO_CONNECTION_MESSAGE;
    default:
      return failedMessage;
  }
}

import type { ApiError } from '@/shared/api/ApiError';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';

import { rejectedFieldMessages } from './activityFieldMessages';

const BAD_REQUEST_STATUS_CODE = 400;
export const NOT_FOUND_STATUS_CODE = 404;
const CONFLICT_STATUS_CODE = 409;

const NO_CONNECTION_MESSAGE = 'Sin conexión. Tus valores siguen aquí: inténtalo de nuevo.';
const PROJECT_CHANGED_MESSAGE =
  'El proyecto cambió mientras guardabas. Ya tienes los datos nuevos: inténtalo de nuevo.';

/** What a form does with each kind of failed write. */
export type SaveFailureView = {
  /** 400: a message under each rejected field. */
  showFieldErrors: (messages: FieldErrorMessages) => void;
  /** 404: the project or the activity no longer exists. */
  showNotFound: () => void;
  /** 409: someone else saved first. The form reads the project again and the user retries. */
  reloadProject: () => void;
  /** Any other failure. The form keeps what the user typed. */
  showToast: (message: string) => void;
};

/**
 * Shows a write the API did not accept. `failedMessage` is the toast for an unexpected
 * error, and for a 400 on a field the form does not show.
 */
export function showSaveFailure(
  error: ApiError,
  failedMessage: string,
  view: SaveFailureView,
): void {
  if (error.isNetworkError) {
    view.showToast(NO_CONNECTION_MESSAGE);
    return;
  }
  const fieldMessages = rejectedFieldMessages(error.errors);
  if (error.statusCode === BAD_REQUEST_STATUS_CODE && Object.keys(fieldMessages).length > 0) {
    view.showFieldErrors(fieldMessages);
    return;
  }
  if (error.statusCode === NOT_FOUND_STATUS_CODE) {
    view.showNotFound();
    return;
  }
  if (error.statusCode === CONFLICT_STATUS_CODE) {
    view.reloadProject();
    view.showToast(PROJECT_CHANGED_MESSAGE);
    return;
  }
  view.showToast(failedMessage);
}

import type { ApiError } from '@/shared/api/ApiError';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';

import { rejectedFieldMessages } from './activityFieldMessages';

const BAD_REQUEST_STATUS_CODE = 400;
export const NOT_FOUND_STATUS_CODE = 404;
const CONFLICT_STATUS_CODE = 409;
/**
 * The 409 of `correctProgressUpdate` when the record is no longer the last one. Any other
 * 409 means the project changed while the request was processed (`docs/openapi.yaml`).
 */
const NOT_LATEST_PROGRESS_UPDATE_MESSAGE = 'Only the latest progress update can be corrected';

const NO_CONNECTION_MESSAGE = 'Sin conexión. Tus valores siguen aquí: inténtalo de nuevo.';
const PROJECT_CHANGED_MESSAGE =
  'El proyecto cambió mientras guardabas. Ya tienes los datos nuevos: inténtalo de nuevo.';
const NOT_LATEST_PROGRESS_MESSAGE =
  'Se registró un avance más reciente. Ya ves el último: revísalo y vuelve a guardar.';

function conflictMessage(error: ApiError): string {
  return error.message === NOT_LATEST_PROGRESS_UPDATE_MESSAGE
    ? NOT_LATEST_PROGRESS_MESSAGE
    : PROJECT_CHANGED_MESSAGE;
}

/** What a form does with each kind of failed write. */
export type SaveFailureView = {
  /** 400: a message under each rejected field. */
  showFieldErrors: (messages: FieldErrorMessages) => void;
  /** 404: the project or the activity no longer exists. */
  showNotFound: () => void;
  /**
   * 409: someone else saved first, or the progress update being corrected is no longer
   * the last one. The form reads the project again and the user retries.
   */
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
    view.showToast(conflictMessage(error));
    return;
  }
  view.showToast(failedMessage);
}

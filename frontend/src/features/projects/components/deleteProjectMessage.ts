const NO_ACTIVITIES = 0;
const ONE_ACTIVITY = 1;
const NO_UNDO_SENTENCE = 'Esta acción no se puede deshacer.';
const ONE_ACTIVITY_SENTENCE = 'También se eliminará su actividad.';

/** What deleting the project takes with it, for the confirmation dialog. */
export function deleteProjectMessage(activityCount: number): string {
  if (activityCount === NO_ACTIVITIES) {
    return NO_UNDO_SENTENCE;
  }
  if (activityCount === ONE_ACTIVITY) {
    return `${ONE_ACTIVITY_SENTENCE} ${NO_UNDO_SENTENCE}`;
  }
  return `También se eliminarán sus ${activityCount} actividades. ${NO_UNDO_SENTENCE}`;
}

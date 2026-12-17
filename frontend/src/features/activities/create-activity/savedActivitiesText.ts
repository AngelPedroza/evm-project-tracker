const ONE_ACTIVITY = 1;
const NAMES_SEPARATOR = ', ';

/** "1 actividad" or "3 actividades". */
export function activityCountText(count: number): string {
  return count === ONE_ACTIVITY ? `${count} actividad` : `${count} actividades`;
}

/** What the form says after "Guardar y agregar otra actividad": how many were saved and which. */
export function savedActivitiesText(names: string[]): string {
  return `Ya guardaste ${activityCountText(names.length)}: ${names.join(NAMES_SEPARATOR)}.`;
}

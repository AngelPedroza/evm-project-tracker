/**
 * Whether any field differs from the values the form opened with. Closing a form with
 * changes asks before discarding them.
 */
export function hasChanges<TValues extends object>(initial: TValues, current: TValues): boolean {
  return (Object.keys(initial) as (keyof TValues)[]).some((key) => initial[key] !== current[key]);
}

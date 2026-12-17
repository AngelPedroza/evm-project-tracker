import type { DateOnly, ProjectInput } from '@/shared/api/types';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';

const EMPTY_NAME = '';
const NAME_REQUIRED_MESSAGE = 'Escribe un nombre para el proyecto.';
const DATES_REQUIRED_MESSAGE = 'Elige la fecha de inicio y la de fin.';

/** What the project form holds while it is being filled. A date is `null` until one is chosen. */
export type ProjectFormValues = {
  name: string;
  startDate: DateOnly | null;
  endDate: DateOnly | null;
};

export const EMPTY_PROJECT_FORM: ProjectFormValues = {
  name: EMPTY_NAME,
  startDate: null,
  endDate: null,
};

export type ProjectFormReading =
  { isComplete: true; input: ProjectInput } | { isComplete: false; errors: FieldErrorMessages };

/**
 * Turns the form into the body the API receives. It only checks that nothing is missing, so the
 * form does not send a request that cannot succeed: every other rule is checked by the API.
 */
export function readProjectForm({
  name,
  startDate,
  endDate,
}: ProjectFormValues): ProjectFormReading {
  const trimmedName = name.trim();
  if (trimmedName !== EMPTY_NAME && startDate !== null && endDate !== null) {
    return { isComplete: true, input: { name: trimmedName, startDate, endDate } };
  }
  return {
    isComplete: false,
    errors: {
      name: trimmedName === EMPTY_NAME ? NAME_REQUIRED_MESSAGE : undefined,
      startDate: startDate === null ? DATES_REQUIRED_MESSAGE : undefined,
      endDate: endDate === null ? DATES_REQUIRED_MESSAGE : undefined,
    },
  };
}

export function haveSameProjectValues(
  first: ProjectFormValues,
  second: ProjectFormValues,
): boolean {
  return (
    first.name === second.name &&
    first.startDate === second.startDate &&
    first.endDate === second.endDate
  );
}

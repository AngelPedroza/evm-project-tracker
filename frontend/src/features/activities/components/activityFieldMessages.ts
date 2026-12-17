import type { FieldError } from '@/shared/api/ApiError';
import type { FieldErrorMessages } from '@/shared/forms/fieldErrors';
import { fieldErrorsByName } from '@/shared/forms/fieldErrors';

/**
 * What a field says when it is empty or its text is not a number. The form checks only
 * this; ranges and rules are checked by the API.
 */
export const MISSING_FIELD_MESSAGES = {
  name: 'Escribe un nombre para la actividad.',
  bac: 'Escribe el presupuesto de la actividad.',
  dates: 'Elige la fecha de inicio y la de fin.',
  percentComplete: 'Escribe el avance real. Si no ha empezado, escribe 0.',
  actualCost: 'Escribe el costo real. Si aún no hay gasto, escribe 0.',
} as const;

/**
 * What a field says when the API rejects it (400), by the name the API gives the field.
 * The API answers in English for developers; the form shows the design's words.
 */
const REJECTED_FIELD_MESSAGES: FieldErrorMessages = {
  name: MISSING_FIELD_MESSAGES.name,
  bac: 'El presupuesto debe ser mayor que 0.',
  startDate: 'Elige fechas dentro del proyecto.',
  endDate: 'La fecha de fin debe ser posterior a la de inicio.',
  percentComplete: 'El avance real va de 0 a 100.',
  actualCost: 'El costo real no puede ser negativo.',
};

/** The message to show under each field the API rejected. Unknown fields are left out. */
export function rejectedFieldMessages(errors: FieldError[]): FieldErrorMessages {
  const messages: FieldErrorMessages = {};
  for (const field of Object.keys(fieldErrorsByName(errors))) {
    const message = REJECTED_FIELD_MESSAGES[field];
    if (message !== undefined) {
      messages[field] = message;
    }
  }
  return messages;
}

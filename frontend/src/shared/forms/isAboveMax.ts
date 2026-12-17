import { parseNumber } from '@/shared/forms/parseNumber';

/** Whether the typed text is a number above `max`. Text that is not a number yet is not above it. */
export function isAboveMax(text: string, max: number): boolean {
  const value = parseNumber(text);
  return value !== null && value > max;
}

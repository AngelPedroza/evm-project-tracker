import { parseNumber, TYPED_DECIMAL_POINT } from '@/shared/forms/parseNumber';

/** Some keyboards type a comma with their decimal key: iOS set to Colombia does. */
const KEYBOARD_DECIMAL_COMMA = ',';
/** Only digits and at most one decimal point, also while the number is half typed: `12.`. */
const NUMBER_TEXT_PATTERN = /^\d*\.?\d*$/;

/**
 * What a number field keeps after a keystroke, or `null` when it ignores the keystroke.
 * The field takes only digits and one decimal point; a decimal comma becomes the point.
 * With `maxValue`, it also ignores a keystroke that takes the number above it.
 */
export function acceptNumberText(text: string, maxValue?: number): string | null {
  const withPoint = text.replaceAll(KEYBOARD_DECIMAL_COMMA, TYPED_DECIMAL_POINT);
  if (!NUMBER_TEXT_PATTERN.test(withPoint)) {
    return null;
  }

  const value = parseNumber(withPoint);
  const isAboveMax = maxValue !== undefined && value !== null && value > maxValue;
  return isAboveMax ? null : withPoint;
}

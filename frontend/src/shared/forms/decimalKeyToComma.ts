import { DECIMAL_SEPARATOR } from '@/shared/format/formatDecimal';

const KEYBOARD_DECIMAL_POINT = '.';
/** Digits, one point and digits that are not a group of thousands: `12.5`, `0.75`, `1.2345`. */
const POINT_AS_DECIMAL_PATTERN = /^-?\d+\.(\d{1,2}|\d{4,})$/;

/**
 * The numeric keyboard has a single decimal key, and the phone's region decides whether
 * it types a comma or a point. The UI writes decimals with a comma, so a point followed
 * by anything but three digits is read as the decimal comma: `12.5` → `12,5`.
 * A point followed by exactly three digits groups thousands: `7.000` stays as it is.
 */
export function decimalKeyToComma(text: string): string {
  return POINT_AS_DECIMAL_PATTERN.test(text)
    ? text.replace(KEYBOARD_DECIMAL_POINT, DECIMAL_SEPARATOR)
    : text;
}

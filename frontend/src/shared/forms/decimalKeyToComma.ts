import { DECIMAL_SEPARATOR } from '@/shared/format/formatDecimal';

const KEYBOARD_DECIMAL_POINT = '.';

/**
 * The numeric keyboard has a single decimal key, and the phone's region decides whether
 * it types a comma or a point. The UI writes decimals with a comma, so a typed point
 * becomes a comma: `12.5` → `12,5`.
 */
export function decimalKeyToComma(text: string): string {
  return text.replaceAll(KEYBOARD_DECIMAL_POINT, DECIMAL_SEPARATOR);
}

import { DECIMAL_SEPARATOR, THOUSANDS_SEPARATOR } from '@/shared/format/formatDecimal';
import { decimalKeyToComma } from '@/shared/forms/decimalKeyToComma';

/**
 * The UI writes numbers as `1.250,5`: a dot groups thousands and a comma starts the decimals.
 * Accepts plain digits (`5000`, `0,5`) or correctly grouped digits (`1.250,5`), with an
 * optional leading minus sign. A point typed by the keyboard as the decimal key is read as
 * a comma first (`12.5` is `12,5`); grouping is all or nothing: `1.25.0` is not a number.
 */
const NUMBER_PATTERN = /^-?(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$/;
const JAVASCRIPT_DECIMAL_POINT = '.';
const NO_TEXT = '';

/** Turns the text typed in a number field into a number, or `null` when it is not one. */
export function parseNumber(text: string): number | null {
  const trimmed = decimalKeyToComma(text.trim());
  if (!NUMBER_PATTERN.test(trimmed)) {
    return null;
  }

  const withoutGrouping = trimmed.replaceAll(THOUSANDS_SEPARATOR, NO_TEXT);
  return Number(withoutGrouping.replace(DECIMAL_SEPARATOR, JAVASCRIPT_DECIMAL_POINT));
}

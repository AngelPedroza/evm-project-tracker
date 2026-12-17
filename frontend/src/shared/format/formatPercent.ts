import { formatDecimal } from '@/shared/format/formatDecimal';
import { NOT_AVAILABLE_TEXT } from '@/shared/format/notAvailable';

export const PERCENT_SYMBOL = '%';
const DEFAULT_PERCENT_FRACTION_DIGITS = 0;

/** Receives a percentage on the 0 to 100 scale, as the API returns it. */
export function formatPercent(
  value: number | null,
  fractionDigits: number = DEFAULT_PERCENT_FRACTION_DIGITS,
): string {
  if (value === null) {
    return NOT_AVAILABLE_TEXT;
  }

  return `${formatDecimal(value, fractionDigits)}${PERCENT_SYMBOL}`;
}

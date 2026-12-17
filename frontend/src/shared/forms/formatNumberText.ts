import { DECIMAL_SEPARATOR, formatDecimal } from '@/shared/format/formatDecimal';
import { decimalKeyToComma } from '@/shared/forms/decimalKeyToComma';
import { parseNumber } from '@/shared/forms/parseNumber';

const NO_DECIMALS = 0;
const NO_ADORNMENT = '';

type NumberAdornments = {
  prefix?: string;
  suffix?: string;
};

function decimalsTyped(text: string): number {
  const [, decimals] = text.split(DECIMAL_SEPARATOR);
  return decimals === undefined ? NO_DECIMALS : decimals.length;
}

/**
 * How a number field shows its text when it is not being edited: `5000` → `$5.000`.
 * Keeps the decimals the user typed. Text that is not a number is shown as it is.
 */
export function formatNumberText(
  text: string,
  { prefix = NO_ADORNMENT, suffix = NO_ADORNMENT }: NumberAdornments,
): string {
  const value = parseNumber(text);
  if (value === null) {
    return text;
  }

  return `${prefix}${formatDecimal(value, decimalsTyped(decimalKeyToComma(text.trim())))}${suffix}`;
}

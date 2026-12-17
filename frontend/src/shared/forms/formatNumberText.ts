import { formatDecimal } from '@/shared/format/formatDecimal';
import { parseNumber, TYPED_DECIMAL_POINT } from '@/shared/forms/parseNumber';

const NO_DECIMALS = 0;
const NO_ADORNMENT = '';

type NumberAdornments = {
  prefix?: string;
  suffix?: string;
};

function decimalsTyped(text: string): number {
  const [, decimals] = text.trim().split(TYPED_DECIMAL_POINT);
  return decimals === undefined ? NO_DECIMALS : decimals.length;
}

/**
 * How a number field shows its text when it is not being edited, with the separators of the
 * rest of the app: `1250.5` → `1.250,5`.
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

  return `${prefix}${formatDecimal(value, decimalsTyped(text))}${suffix}`;
}

export const MINUS_SIGN = '−';

export const DECIMAL_SEPARATOR = ',';
export const THOUSANDS_SEPARATOR = '.';
const THOUSANDS_GROUP = /\B(?=(\d{3})+(?!\d))/g;

/** Rounds for display only and writes the number the way the UI does: `1.234,56`. */
export function formatDecimal(value: number, fractionDigits: number): string {
  const magnitude = Math.abs(value).toFixed(fractionDigits);
  const [integerPart, fractionPart] = magnitude.split('.');
  const grouped = integerPart.replace(THOUSANDS_GROUP, THOUSANDS_SEPARATOR);
  const unsigned =
    fractionPart === undefined ? grouped : `${grouped}${DECIMAL_SEPARATOR}${fractionPart}`;
  const isNegative = value < 0 && Number(magnitude) > 0;

  return isNegative ? `${MINUS_SIGN}${unsigned}` : unsigned;
}

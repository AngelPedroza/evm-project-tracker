import { formatDecimal } from '@/shared/format/formatDecimal';
import { NOT_AVAILABLE_TEXT } from '@/shared/format/notAvailable';

const INDEX_FRACTION_DIGITS = 2;

/** Formats a CPI or SPI value. */
export function formatIndex(value: number | null): string {
  if (value === null) {
    return NOT_AVAILABLE_TEXT;
  }

  return formatDecimal(value, INDEX_FRACTION_DIGITS);
}

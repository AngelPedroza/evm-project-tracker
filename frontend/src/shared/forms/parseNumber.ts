/** The decimal mark a number field holds while it is being edited: `46.5`. */
export const TYPED_DECIMAL_POINT = '.';
/** Digits with at most one decimal point and at least one digit: `5000`, `46.5`, `12.`, `.5`. */
const NUMBER_PATTERN = /^(\d+\.?\d*|\.\d+)$/;

/** Turns the text of a number field into a number, or `null` when it is not one. */
export function parseNumber(text: string): number | null {
  const trimmed = text.trim();
  return NUMBER_PATTERN.test(trimmed) ? Number(trimmed) : null;
}

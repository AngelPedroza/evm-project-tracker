const ZERO_DIVISOR = 0;

/**
 * The only division of the EVM calculation. The result is not available
 * (`null`) when the divisor is zero or when either operand is not available.
 */
export function safeDivide(
  dividend: number | null,
  divisor: number | null,
): number | null {
  if (dividend === null || divisor === null || divisor === ZERO_DIVISOR) {
    return null;
  }

  return dividend / divisor;
}

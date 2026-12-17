import { safeDivide } from '../../../../../../src/projects/domain/evm/internal/safe-divide.js';

const DECIMALS = 4;

describe('safeDivide', () => {
  it('divides when the divisor is not zero', () => {
    expect(safeDivide(6000, 8300)).toBeCloseTo(0.7229, DECIMALS);
  });

  it('returns null when the divisor is zero', () => {
    expect(safeDivide(4000, 0)).toBeNull();
  });
});

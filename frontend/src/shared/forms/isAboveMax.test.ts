import { isAboveMax } from './isAboveMax';

describe('isAboveMax', () => {
  it('stops a number above the limit and lets the limit itself through', () => {
    expect(isAboveMax('101', 100)).toBe(true);
    expect(isAboveMax('100', 100)).toBe(false);
    expect(isAboveMax('99,5', 100)).toBe(false);
  });
});

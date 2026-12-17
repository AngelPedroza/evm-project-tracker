import { decimalKeyToComma } from './decimalKeyToComma';

describe('decimalKeyToComma', () => {
  it('reads a point followed by one or two digits as the decimal comma', () => {
    expect(decimalKeyToComma('12.5')).toBe('12,5');
    expect(decimalKeyToComma('0.75')).toBe('0,75');
  });

  it('leaves grouped thousands, commas and plain digits as they are', () => {
    expect(decimalKeyToComma('7.000')).toBe('7.000');
    expect(decimalKeyToComma('1.250,5')).toBe('1.250,5');
    expect(decimalKeyToComma('5000')).toBe('5000');
  });
});

import { decimalKeyToComma } from './decimalKeyToComma';

describe('decimalKeyToComma', () => {
  it('turns the point typed by the keyboard into a decimal comma', () => {
    expect(decimalKeyToComma('12.5')).toBe('12,5');
  });

  it('leaves digits and commas as they are', () => {
    expect(decimalKeyToComma('60,5')).toBe('60,5');
    expect(decimalKeyToComma('5000')).toBe('5000');
  });
});

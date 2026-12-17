import { parseNumber } from './parseNumber';

describe('parseNumber', () => {
  it('reads digits with an optional decimal point', () => {
    expect(parseNumber('5000')).toBe(5000);
    expect(parseNumber('1250.5')).toBe(1250.5);
    expect(parseNumber('.5')).toBe(0.5);
  });

  it('returns null for text that is not a number', () => {
    expect(parseNumber('')).toBeNull();
    expect(parseNumber('.')).toBeNull();
    expect(parseNumber('1.25.0')).toBeNull();
  });
});

import { parseNumber } from './parseNumber';

describe('parseNumber', () => {
  it('reads grouped thousands with a dot and decimals with a comma', () => {
    expect(parseNumber('1.250,5')).toBe(1250.5);
  });

  it('reads plain digits, with or without decimals', () => {
    expect(parseNumber('5000')).toBe(5000);
    expect(parseNumber('0,5')).toBe(0.5);
  });

  it('returns null for empty or invalid text', () => {
    expect(parseNumber('')).toBeNull();
    expect(parseNumber('12a')).toBeNull();
    expect(parseNumber('1.25.0')).toBeNull();
  });

  it('reads the point of a keyboard that types it as the decimal key', () => {
    expect(parseNumber('12.5')).toBe(12.5);
    expect(parseNumber('7.000')).toBe(7000);
  });
});

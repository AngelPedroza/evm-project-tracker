import { acceptNumberText } from './acceptNumberText';

describe('acceptNumberText', () => {
  it('keeps digits and a single decimal point', () => {
    expect(acceptNumberText('1250')).toBe('1250');
    expect(acceptNumberText('12.')).toBe('12.');
    expect(acceptNumberText('12.5')).toBe('12.5');
  });

  it('ignores any other symbol and a second decimal point', () => {
    expect(acceptNumberText('100-')).toBeNull();
    expect(acceptNumberText('10 0')).toBeNull();
    expect(acceptNumberText('12.5.')).toBeNull();
  });

  it('turns the decimal comma of the keyboard into the point', () => {
    expect(acceptNumberText('12,5')).toBe('12.5');
    expect(acceptNumberText('12.5,')).toBeNull();
  });

  it('ignores a number above the limit and lets the limit itself through', () => {
    expect(acceptNumberText('101', 100)).toBeNull();
    expect(acceptNumberText('100', 100)).toBe('100');
    expect(acceptNumberText('99.5', 100)).toBe('99.5');
  });
});

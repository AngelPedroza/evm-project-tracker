import { formatIndex } from './formatIndex';

describe('formatIndex', () => {
  it('rounds to two decimals with a decimal comma', () => {
    expect(formatIndex(0.7228)).toBe('0,72');
  });

  it('shows N/A when the value is null', () => {
    expect(formatIndex(null)).toBe('N/A');
  });

  it('shows zero as a valid value', () => {
    expect(formatIndex(0)).toBe('0,00');
  });
});

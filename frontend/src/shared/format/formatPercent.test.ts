import { formatPercent } from './formatPercent';

describe('formatPercent', () => {
  it('uses a decimal comma when decimals are requested', () => {
    expect(formatPercent(35.8333, 2)).toBe('35,83%');
  });

  it('shows N/A when the value is null', () => {
    expect(formatPercent(null)).toBe('N/A');
  });

  it('shows zero as a whole percentage', () => {
    expect(formatPercent(0)).toBe('0%');
  });
});

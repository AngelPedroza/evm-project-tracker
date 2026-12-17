import { formatMoney } from './formatMoney';

describe('formatMoney', () => {
  it('groups thousands with a dot and rounds to whole units', () => {
    expect(formatMoney(33199.6)).toBe('$33.200');
  });

  it('shows N/A when the value is null', () => {
    expect(formatMoney(null)).toBe('N/A');
  });

  it('puts the minus sign before the currency symbol', () => {
    expect(formatMoney(-2300)).toBe('−$2.300');
  });
});

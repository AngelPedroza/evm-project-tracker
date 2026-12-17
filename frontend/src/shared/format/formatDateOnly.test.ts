import { formatDateOnly, formatDateWithWeekday } from './formatDateOnly';

describe('formatDateOnly', () => {
  it('writes the day, the short month and the year', () => {
    expect(formatDateOnly('2026-12-16')).toBe('16 dic 2026');
  });

  it('adds the short day of the week for the calendar heading', () => {
    expect(formatDateWithWeekday('2027-01-10')).toBe('dom, 10 ene 2027');
  });
});

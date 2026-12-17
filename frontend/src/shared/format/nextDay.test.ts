import { nextDay } from './nextDay';

describe('nextDay', () => {
  it('carries the day over to the next month and year', () => {
    expect(nextDay('2026-12-31')).toBe('2027-01-01');
  });
});

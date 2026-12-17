import { formatUtcDay } from './formatUtcDay';

describe('formatUtcDay', () => {
  it('shows the UTC day even when the phone is still on the day before', () => {
    expect(formatUtcDay('2026-12-17T02:29:00.000Z')).toBe('17 dic 2026');
  });
});

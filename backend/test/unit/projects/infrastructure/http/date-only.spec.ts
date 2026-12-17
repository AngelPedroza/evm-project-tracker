import {
  dateOnlySchema,
  formatDateOnly,
} from '../../../../../src/projects/infrastructure/http/date-only.js';

describe('date-only', () => {
  it('parses a YYYY-MM-DD text into a Date at UTC midnight', () => {
    expect(dateOnlySchema.parse('2026-12-16')).toEqual(
      new Date(Date.UTC(2026, 11, 16, 0, 0, 0, 0)),
    );
  });

  it('rejects a date that does not exist in the calendar', () => {
    expect(dateOnlySchema.safeParse('2026-02-30').success).toBe(false);
  });

  it('formats a Date back into the same YYYY-MM-DD text', () => {
    expect(formatDateOnly(dateOnlySchema.parse('2026-12-16'))).toBe(
      '2026-12-16',
    );
  });
});

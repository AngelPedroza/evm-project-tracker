import { InvalidDateRange } from './errors.js';

export function assertEndsAfterStart(startDate: Date, endDate: Date): void {
  if (endDate.getTime() <= startDate.getTime()) {
    throw new InvalidDateRange();
  }
}

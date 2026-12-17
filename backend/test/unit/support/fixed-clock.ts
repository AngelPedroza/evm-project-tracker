import type { Clock } from '../../../src/projects/application/ports/clock.js';

export class FixedClock implements Clock {
  constructor(private readonly date: Date) {}

  now(): Date {
    return this.date;
  }
}

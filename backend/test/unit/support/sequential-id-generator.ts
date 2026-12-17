import type { IdGenerator } from '../../../src/projects/application/ports/id-generator.js';

const ID_PREFIX = 'id-';

export class SequentialIdGenerator implements IdGenerator {
  private lastNumber = 0;

  nextId(): string {
    this.lastNumber += 1;
    return `${ID_PREFIX}${this.lastNumber}`;
  }
}

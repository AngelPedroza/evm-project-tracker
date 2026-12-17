import { Types } from 'mongoose';
import type { IdGenerator } from '../application/ports/id-generator.js';

export class ObjectIdGenerator implements IdGenerator {
  nextId(): string {
    return new Types.ObjectId().toHexString();
  }
}

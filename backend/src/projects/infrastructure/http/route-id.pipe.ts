import type { PipeTransform } from '@nestjs/common';
import {
  ActivityNotFound,
  ProgressUpdateNotFound,
  ProjectNotFound,
  type DomainError,
} from '../../domain/errors.js';

// Identifiers are MongoDB ObjectId texts: 24 hexadecimal characters.
const ID_FORMAT = /^[0-9a-f]{24}$/i;

// An identifier with an invalid format cannot belong to any resource, so it is
// answered like one that does not exist: with the not-found error of its resource.
export class RouteIdPipe implements PipeTransform<string, string> {
  constructor(private readonly notFound: (id: string) => DomainError) {}

  transform(id: string): string {
    if (!ID_FORMAT.test(id)) {
      throw this.notFound(id);
    }
    return id;
  }
}

export const projectIdPipe = new RouteIdPipe((id) => new ProjectNotFound(id));
export const activityIdPipe = new RouteIdPipe((id) => new ActivityNotFound(id));
export const progressUpdateIdPipe = new RouteIdPipe(
  (id) => new ProgressUpdateNotFound(id),
);

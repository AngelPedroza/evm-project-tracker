import { Catch, ConflictException, type ArgumentsHost } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { ConcurrencyConflict } from '../../application/errors.js';

export const CONCURRENCY_CONFLICT_MESSAGE =
  'The project was changed by another request. Reload it and try again';

// The write that was saved first stays. The other one is not retried by the
// server: the client reloads the project and sends the change again.
@Catch(ConcurrencyConflict)
export class ConcurrencyConflictFilter extends BaseExceptionFilter {
  override catch(_error: ConcurrencyConflict, host: ArgumentsHost): void {
    super.catch(new ConflictException(CONCURRENCY_CONFLICT_MESSAGE), host);
  }
}

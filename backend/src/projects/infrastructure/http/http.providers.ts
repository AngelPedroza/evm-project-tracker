import type { Provider } from '@nestjs/common';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { ConcurrencyConflictFilter } from './concurrency-conflict.filter.js';
import { DomainErrorFilter } from './domain-error.filter.js';
import { createValidationPipe } from './validation.js';

export const httpProviders: Provider[] = [
  { provide: APP_FILTER, useClass: DomainErrorFilter },
  { provide: APP_FILTER, useClass: ConcurrencyConflictFilter },
  { provide: APP_PIPE, useFactory: createValidationPipe },
];

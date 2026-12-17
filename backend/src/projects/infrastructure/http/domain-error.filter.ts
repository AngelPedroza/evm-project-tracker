import {
  Catch,
  HttpException,
  HttpStatus,
  type ArgumentsHost,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import {
  ActivityNotFound,
  ActivityOutOfProjectRange,
  DomainError,
  InvalidDateRange,
  NotLatestProgressUpdate,
  ProgressUpdateNotFound,
  ProjectNotFound,
} from '../../domain/errors.js';
import { validationErrorBody, type ValidationErrorBody } from './validation.js';

interface ErrorBody {
  statusCode: number;
  message: string;
}

type DomainErrorClass = new (...args: never[]) => DomainError;

function errorBody(statusCode: number, message: string): ErrorBody {
  return { statusCode, message };
}

// One entry per domain error. The messages are fixed texts of the contract:
// they never repeat the internal message of the error.
const DOMAIN_ERROR_RESPONSES = new Map<
  DomainErrorClass,
  ErrorBody | ValidationErrorBody
>([
  [ProjectNotFound, errorBody(HttpStatus.NOT_FOUND, 'Project not found')],
  [ActivityNotFound, errorBody(HttpStatus.NOT_FOUND, 'Activity not found')],
  [
    ProgressUpdateNotFound,
    errorBody(HttpStatus.NOT_FOUND, 'Progress update not found'),
  ],
  [
    NotLatestProgressUpdate,
    errorBody(
      HttpStatus.CONFLICT,
      'Only the latest progress update can be corrected',
    ),
  ],
  [
    InvalidDateRange,
    validationErrorBody([
      { field: 'endDate', message: 'endDate must be after startDate' },
    ]),
  ],
  [
    ActivityOutOfProjectRange,
    validationErrorBody([
      {
        field: 'startDate',
        message: 'startDate and endDate must be within the project dates',
      },
    ]),
  ],
]);

@Catch(DomainError)
export class DomainErrorFilter extends BaseExceptionFilter {
  override catch(error: DomainError, host: ArgumentsHost): void {
    const body = DOMAIN_ERROR_RESPONSES.get(
      error.constructor as DomainErrorClass,
    );
    // A domain error without an entry is answered like any unknown error.
    super.catch(body ? new HttpException(body, body.statusCode) : error, host);
  }
}

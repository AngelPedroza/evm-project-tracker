import {
  BadRequestException,
  HttpStatus,
  StandardSchemaValidationPipe,
  type StandardSchemaValidationPipeOptions,
} from '@nestjs/common';

const VALIDATION_FAILED_MESSAGE = 'Validation failed';
const FIELD_PATH_SEPARATOR = '.';

export interface FieldError {
  field: string;
  message: string;
}

export interface ValidationErrorBody {
  statusCode: HttpStatus.BAD_REQUEST;
  message: string;
  errors: FieldError[];
}

type SchemaIssues = Parameters<
  NonNullable<StandardSchemaValidationPipeOptions['exceptionFactory']>
>[0];

export function validationErrorBody(errors: FieldError[]): ValidationErrorBody {
  return {
    statusCode: HttpStatus.BAD_REQUEST,
    message: VALIDATION_FAILED_MESSAGE,
    errors,
  };
}

function toFieldError(issue: SchemaIssues[number]): FieldError {
  const segments = issue.path ?? [];
  const field = segments
    .map((segment) =>
      String(typeof segment === 'object' ? segment.key : segment),
    )
    .join(FIELD_PATH_SEPARATOR);
  return { field, message: issue.message };
}

export function validationExceptionFactory(
  issues: SchemaIssues,
): BadRequestException {
  return new BadRequestException(validationErrorBody(issues.map(toFieldError)));
}

export function createValidationPipe(): StandardSchemaValidationPipe {
  return new StandardSchemaValidationPipe({
    exceptionFactory: validationExceptionFactory,
  });
}

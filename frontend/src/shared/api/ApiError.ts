export type FieldError = {
  field: string;
  message: string;
};

export const NO_RESPONSE_STATUS_CODE = 0;

const UNEXPECTED_ERROR_MESSAGE = 'Unexpected error';

export class ApiError extends Error {
  readonly statusCode: number;
  readonly errors: FieldError[];

  constructor(statusCode: number, message: string, errors: FieldError[] = []) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errors = errors;
  }

  get isNetworkError(): boolean {
    return this.statusCode === NO_RESPONSE_STATUS_CODE;
  }
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }
  const message = error instanceof Error ? error.message : UNEXPECTED_ERROR_MESSAGE;
  return new ApiError(NO_RESPONSE_STATUS_CODE, message);
}

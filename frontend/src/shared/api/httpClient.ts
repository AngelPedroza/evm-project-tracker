import type { FieldError } from './ApiError';
import { ApiError, NO_RESPONSE_STATUS_CODE } from './ApiError';
import { apiConfig } from './config';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type ErrorBody = {
  message?: string;
  errors?: FieldError[];
};

const HTTP_NO_CONTENT = 204;
const JSON_CONTENT_TYPE = 'application/json';
const NETWORK_ERROR_MESSAGE = 'Could not reach the server';
const UNREADABLE_ERROR_MESSAGE = 'The server returned an unexpected response';

function buildRequestInit(method: HttpMethod, body?: unknown): RequestInit {
  if (body === undefined) {
    return { method, headers: { Accept: JSON_CONTENT_TYPE } };
  }
  return {
    method,
    headers: { Accept: JSON_CONTENT_TYPE, 'Content-Type': JSON_CONTENT_TYPE },
    body: JSON.stringify(body),
  };
}

async function send(method: HttpMethod, path: string, body?: unknown): Promise<Response> {
  try {
    return await fetch(`${apiConfig.baseUrl}${path}`, buildRequestInit(method, body));
  } catch {
    throw new ApiError(NO_RESPONSE_STATUS_CODE, NETWORK_ERROR_MESSAGE);
  }
}

async function readErrorBody(response: Response): Promise<ErrorBody> {
  try {
    return (await response.json()) as ErrorBody;
  } catch {
    return {};
  }
}

async function toResponseError(response: Response): Promise<ApiError> {
  const body = await readErrorBody(response);
  return new ApiError(response.status, body.message ?? UNREADABLE_ERROR_MESSAGE, body.errors);
}

async function request<TResponse>(
  method: HttpMethod,
  path: string,
  body?: unknown,
): Promise<TResponse> {
  const response = await send(method, path, body);
  if (!response.ok) {
    throw await toResponseError(response);
  }
  if (response.status === HTTP_NO_CONTENT) {
    return undefined as TResponse;
  }
  return (await response.json()) as TResponse;
}

export const httpClient = {
  get: <TResponse>(path: string) => request<TResponse>('GET', path),
  post: <TResponse>(path: string, body: unknown) => request<TResponse>('POST', path, body),
  put: (path: string, body: unknown) => request<void>('PUT', path, body),
  patch: (path: string, body: unknown) => request<void>('PATCH', path, body),
  delete: (path: string) => request<void>('DELETE', path),
};

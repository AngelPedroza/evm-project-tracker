import { useCallback, useRef, useState } from 'react';

import { toApiError } from '@/shared/api/ApiError';
import type { ApiError } from '@/shared/api/ApiError';

export type SubmitResult<TResult> =
  | { succeeded: true; data: TResult }
  | { succeeded: false; error: ApiError };

export type ApiMutation<TArgs extends readonly unknown[], TResult> = {
  submit: (...args: TArgs) => Promise<SubmitResult<TResult>>;
  isSubmitting: boolean;
  error: ApiError | null;
};

/**
 * Writes to the API. `submit` never rejects: it resolves with the outcome.
 * While a write is in progress, calling `submit` again does not send a second
 * request: it returns the outcome of the one in progress.
 */
export function useApiMutation<TArgs extends readonly unknown[], TResult>(
  apiFunction: (...args: TArgs) => Promise<TResult>,
): ApiMutation<TArgs, TResult> {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const submissionInProgress = useRef<Promise<SubmitResult<TResult>> | null>(null);

  const send = useCallback(
    async (args: TArgs): Promise<SubmitResult<TResult>> => {
      try {
        const data = await apiFunction(...args);
        return { succeeded: true, data };
      } catch (caught: unknown) {
        const apiError = toApiError(caught);
        setError(apiError);
        return { succeeded: false, error: apiError };
      }
    },
    [apiFunction],
  );

  const submit = useCallback(
    (...args: TArgs): Promise<SubmitResult<TResult>> => {
      if (submissionInProgress.current !== null) {
        return submissionInProgress.current;
      }
      setIsSubmitting(true);
      setError(null);
      const submission = send(args).finally(() => {
        submissionInProgress.current = null;
        setIsSubmitting(false);
      });
      submissionInProgress.current = submission;
      return submission;
    },
    [send],
  );

  return { submit, isSubmitting, error };
}

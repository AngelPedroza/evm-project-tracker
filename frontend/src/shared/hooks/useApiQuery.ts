import { useCallback, useEffect, useState } from 'react';
import type { ApiError } from '@/shared/api/ApiError';
import { toApiError } from '@/shared/api/ApiError';

type QueryState<TData> = {
  data: TData | null;
  isLoading: boolean;
  error: ApiError | null;
};

export type ApiQuery<TData> = QueryState<TData> & {
  reload: () => void;
};

/**
 * Reads from the API. Calls `apiFunction` with `args` when the component mounts,
 * when an argument changes and when `reload` is called. The data of the previous
 * read stays available while a new one is loading.
 */
export function useApiQuery<TArgs extends readonly unknown[], TData>(
  apiFunction: (...args: TArgs) => Promise<TData>,
  ...args: TArgs
): ApiQuery<TData> {
  const [state, setState] = useState<QueryState<TData>>({
    data: null,
    isLoading: true,
    error: null,
  });
  const [reloadCount, setReloadCount] = useState(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: the arguments are listed one by one, so a new array with the same values does not read again, and reloadCount is the trigger of reload().
  useEffect(() => {
    let isLatestRead = true;
    setState((previous) => ({ ...previous, isLoading: true, error: null }));

    apiFunction(...args)
      .then((data) => {
        if (isLatestRead) {
          setState({ data, isLoading: false, error: null });
        }
      })
      .catch((error: unknown) => {
        if (isLatestRead) {
          setState((previous) => ({ ...previous, isLoading: false, error: toApiError(error) }));
        }
      });

    return () => {
      isLatestRead = false;
    };
  }, [apiFunction, reloadCount, ...args]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  return { ...state, reload };
}

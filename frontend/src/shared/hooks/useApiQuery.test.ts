import { renderHook, waitFor } from '@testing-library/react-native';

import { ApiError } from '@/shared/api/ApiError';

import { useApiQuery } from './useApiQuery';

describe('useApiQuery', () => {
  it('exposes the data once the API function resolves', async () => {
    const fetchName = jest.fn((projectId: string) => Promise.resolve(`name of ${projectId}`));

    const { result } = await renderHook(() => useApiQuery(fetchName, 'p1'));

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toBe('name of p1');
    expect(result.current.error).toBeNull();
    expect(fetchName).toHaveBeenCalledTimes(1);
  });

  it('exposes the error when the API function fails', async () => {
    const notFound = new ApiError(404, 'Project not found');
    const fetchName = jest.fn((): Promise<string> => Promise.reject(notFound));

    const { result } = await renderHook(() => useApiQuery(fetchName));

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBe(notFound);
    expect(result.current.data).toBeNull();
  });
});

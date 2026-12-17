import { act, renderHook } from '@testing-library/react-native';

import { useApiMutation } from './useApiMutation';

describe('useApiMutation', () => {
  it('resolves with the data the API function returns', async () => {
    const createProject = jest.fn((name: string) => Promise.resolve({ id: `id of ${name}` }));
    const { result } = await renderHook(() => useApiMutation(createProject));

    const outcome = await act(() => result.current.submit('Portal'));

    expect(outcome).toEqual({ succeeded: true, data: { id: 'id of Portal' } });
    expect(result.current.isSubmitting).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('flags the write as in progress and does not send a second one meanwhile', async () => {
    let finishWrite: () => void = () => undefined;
    const deleteProject = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          finishWrite = resolve;
        }),
    );
    const { result } = await renderHook(() => useApiMutation(deleteProject));

    await act(async () => {
      void result.current.submit();
      void result.current.submit();
    });

    expect(result.current.isSubmitting).toBe(true);
    expect(deleteProject).toHaveBeenCalledTimes(1);

    await act(async () => {
      finishWrite();
    });

    expect(result.current.isSubmitting).toBe(false);
  });
});

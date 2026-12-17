import { act, renderHook } from '@testing-library/react-native';
import { useFocusEffect } from 'expo-router';

import { setNotice } from './pendingNotice';
import { useNotice } from './useNotice';

/** Runs the effect the hook gave to `useFocusEffect`, as expo-router does when the screen gets focus. */
function focusTheScreen() {
  const [effect] = jest.mocked(useFocusEffect).mock.calls[0];
  effect();
}

describe('useNotice', () => {
  it('shows the notice left before the screen got focus once, not when the user comes back', async () => {
    setNotice('Avance actualizado');
    const { result } = await renderHook(() => useNotice());

    await act(() => focusTheScreen());
    expect(result.current.notice).toBe('Avance actualizado');

    await act(() => focusTheScreen());
    expect(result.current.notice).toBeNull();
  });
});

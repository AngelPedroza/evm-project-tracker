import { renderHook } from '@testing-library/react-native';
import { useFocusEffect } from 'expo-router';

import { useRefetchOnFocus } from './useRefetchOnFocus';

jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  useFocusEffect: jest.fn(),
}));

/** Runs the effect the hook gave to `useFocusEffect`, as expo-router does when the screen gets focus. */
function focusTheScreen() {
  const [effect] = jest.mocked(useFocusEffect).mock.calls[0];
  effect();
}

describe('useRefetchOnFocus', () => {
  it('reads again when the screen comes back into focus, not when it opens', async () => {
    const refetch = jest.fn();
    await renderHook(() => useRefetchOnFocus(refetch));

    focusTheScreen();
    expect(refetch).not.toHaveBeenCalled();

    focusTheScreen();
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});

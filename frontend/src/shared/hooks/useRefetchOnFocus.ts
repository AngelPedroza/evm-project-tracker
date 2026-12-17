import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';

/**
 * Reads the screen's data again each time the screen comes back into focus, for example after
 * a form saved a change and went back. The first focus is skipped: the screen has just read
 * its data when it opened. `refetch` must keep its identity, like `reload` of `useApiQuery`.
 */
export function useRefetchOnFocus(refetch: () => void): void {
  const hasBeenFocused = useRef(false);

  useFocusEffect(
    useCallback(() => {
      if (hasBeenFocused.current) {
        refetch();
        return;
      }
      hasBeenFocused.current = true;
    }, [refetch]),
  );
}

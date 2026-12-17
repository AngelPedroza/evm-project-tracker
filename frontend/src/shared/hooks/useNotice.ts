import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { takeNotice } from './pendingNotice';

export type ScreenNotice = {
  /** The text for the screen's `Toast`, or `null` when there is nothing to show. */
  notice: string | null;
  hideNotice: () => void;
};

/**
 * Shows the notice that a form left with `setNotice` before opening this screen. The screen
 * reads it when it gains focus and hides it when it loses focus, so it shows only once.
 */
export function useNotice(): ScreenNotice {
  const [notice, setVisibleNotice] = useState<string | null>(null);
  const hideNotice = useCallback(() => setVisibleNotice(null), []);

  useFocusEffect(
    useCallback(() => {
      setVisibleNotice(takeNotice());
      return hideNotice;
    }, [hideNotice]),
  );

  return { notice, hideNotice };
}

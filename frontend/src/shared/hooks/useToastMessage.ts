import { useCallback, useState } from 'react';

export type ToastMessage = {
  /** The text for the screen's `Toast`, or `null` when there is nothing to show. */
  message: string | null;
  show: (message: string) => void;
  hide: () => void;
};

/** The message of a screen's `Toast`, for example why the last save failed. */
export function useToastMessage(initialMessage: string | null = null): ToastMessage {
  const [message, setMessage] = useState<string | null>(initialMessage);
  const hide = useCallback(() => setMessage(null), []);

  return { message, show: setMessage, hide };
}

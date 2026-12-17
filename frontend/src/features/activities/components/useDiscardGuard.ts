import { useState } from 'react';

export type DiscardGuard = {
  /** What the X of the form does: asks first when something changed, else leaves. */
  close: () => void;
  isDialogVisible: boolean;
  keepEditing: () => void;
  discard: () => void;
};

/** Closing a form with changes asks before discarding them. */
export function useDiscardGuard(isChanged: boolean, leave: () => void): DiscardGuard {
  const [isDialogVisible, setIsDialogVisible] = useState(false);

  function close() {
    if (isChanged) {
      setIsDialogVisible(true);
    } else {
      leave();
    }
  }

  return {
    close,
    isDialogVisible,
    keepEditing: () => setIsDialogVisible(false),
    discard: leave,
  };
}

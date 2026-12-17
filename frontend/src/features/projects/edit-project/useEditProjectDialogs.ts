import { useRouter } from 'expo-router';
import { useState } from 'react';

type OpenDialog = 'discard' | 'conflict' | null;

/**
 * The two confirmations of "Editar proyecto", one open at a time: discard the changes when
 * the form is closed with changes, and read the project again when another write changed it.
 */
export function useEditProjectDialogs(hasChanges: boolean, onReload: () => void) {
  const router = useRouter();
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null);
  const closeDialog = () => setOpenDialog(null);

  function close() {
    if (hasChanges) {
      setOpenDialog('discard');
      return;
    }
    router.back();
  }

  function discard() {
    closeDialog();
    router.back();
  }

  function reload() {
    closeDialog();
    onReload();
  }

  return {
    openDialog,
    closeDialog,
    close,
    discard,
    reload,
    showConflict: () => setOpenDialog('conflict'),
  };
}

import { useCallback, useState } from 'react';

const DELETE_FAILED_MESSAGE = 'No se pudo eliminar el proyecto. Inténtalo de nuevo.';

/**
 * Deleting a project from its frame: the "Más acciones" menu that offers it, the
 * confirmation that deletes it and the message shown when deleting fails.
 */
export function useProjectDeletion() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [failureMessage, setFailureMessage] = useState<string | null>(null);
  const hideFailure = useCallback(() => setFailureMessage(null), []);

  function askToDelete() {
    setIsMenuOpen(false);
    setIsDeleteDialogOpen(true);
  }

  function showDeleteFailure() {
    setIsDeleteDialogOpen(false);
    setFailureMessage(DELETE_FAILED_MESSAGE);
  }

  return {
    isMenuOpen,
    openMenu: () => setIsMenuOpen(true),
    closeMenu: () => setIsMenuOpen(false),
    isDeleteDialogOpen,
    askToDelete,
    cancelDelete: () => setIsDeleteDialogOpen(false),
    showDeleteFailure,
    failureMessage,
    hideFailure,
  };
}

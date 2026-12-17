import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';

import type { DiscardGuard } from './useDiscardGuard';

const KEEP_EDITING_LABEL = 'Seguir editando';
const DISCARD_LABEL = 'Descartar';

type DiscardChangesDialogProps = {
  /** When the dialog shows and what each of its buttons does. */
  guard: Pick<DiscardGuard, 'isDialogVisible' | 'keepEditing' | 'discard'>;
  title: string;
  message: string;
};

/** Asks before closing a form with changes: "Seguir editando" stays, "Descartar" leaves. */
export function DiscardChangesDialog({ guard, title, message }: DiscardChangesDialogProps) {
  return (
    <ConfirmDialog
      visible={guard.isDialogVisible}
      title={title}
      message={message}
      cancelLabel={KEEP_EDITING_LABEL}
      confirmLabel={DISCARD_LABEL}
      onCancel={guard.keepEditing}
      onConfirm={guard.discard}
    />
  );
}

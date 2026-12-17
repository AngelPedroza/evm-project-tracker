import { ConfirmDialog } from '@/shared/ui/ConfirmDialog';

const MESSAGE =
  'Se eliminarán su presupuesto y su historial de avances, y los indicadores del proyecto se recalcularán. Esta acción no se puede deshacer.';
const CANCEL_LABEL = 'Cancelar';
const DELETE_LABEL = 'Eliminar';

type DeleteActivityDialogProps = {
  visible: boolean;
  activityName: string;
  onCancel: () => void;
  onConfirm: () => void;
};

/** Asks before deleting: says what is lost and that it cannot be undone. */
export function DeleteActivityDialog({
  visible,
  activityName,
  onCancel,
  onConfirm,
}: DeleteActivityDialogProps) {
  return (
    <ConfirmDialog
      visible={visible}
      title={`¿Eliminar «${activityName}»?`}
      message={MESSAGE}
      cancelLabel={CANCEL_LABEL}
      confirmLabel={DELETE_LABEL}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  );
}

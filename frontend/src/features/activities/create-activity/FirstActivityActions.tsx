import { TextButton } from '../components/TextButton';

import { SaveAndAddAnotherButton } from './SaveAndAddAnotherButton';
import { activityCountText } from './savedActivitiesText';

const SKIP_LABEL = 'Omitir por ahora';

type FirstActivityActionsProps = {
  /** The activities saved with "Guardar y agregar otra actividad" on this visit. */
  savedCount: number;
  onSaveAndAddAnother: () => void;
  /** True while a save is running. */
  isSaving: boolean;
  onFinish: () => void;
};

/**
 * Under the form, when it is the second step of creating a project: save and add another
 * activity, or finish and open the project.
 */
export function FirstActivityActions({
  savedCount,
  onSaveAndAddAnother,
  isSaving,
  onFinish,
}: FirstActivityActionsProps) {
  const finishLabel = savedCount > 0 ? `Terminar con ${activityCountText(savedCount)}` : SKIP_LABEL;

  return (
    <>
      <SaveAndAddAnotherButton onPress={onSaveAndAddAnother} isDisabled={isSaving} />
      <TextButton label={finishLabel} onPress={onFinish} />
    </>
  );
}

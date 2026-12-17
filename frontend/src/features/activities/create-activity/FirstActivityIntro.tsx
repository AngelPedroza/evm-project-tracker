import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { savedActivitiesText } from './savedActivitiesText';

const STEP_TEXT = 'Paso 2 de 2';
const FIRST_TITLE = 'Primera actividad';
const FIRST_MESSAGE =
  'El proyecto ya está creado. Los indicadores salen de los datos de cada actividad: presupuesto, fechas, avance real y costo real.';
const ANOTHER_TITLE = 'Otra actividad';

type FirstActivityIntroProps = {
  /** The activities saved with "Guardar y agregar otra actividad" on this visit, in order. */
  savedActivityNames: string[];
};

/** The heading of the form when it is the second step of creating a project. */
export function FirstActivityIntro({ savedActivityNames }: FirstActivityIntroProps) {
  const hasSavedActivities = savedActivityNames.length > 0;

  return (
    <View style={styles.intro}>
      <Text style={styles.step}>{STEP_TEXT}</Text>
      <Text style={styles.title} accessibilityRole="header">
        {hasSavedActivities ? ANOTHER_TITLE : FIRST_TITLE}
      </Text>
      <Text style={styles.message}>
        {hasSavedActivities ? savedActivitiesText(savedActivityNames) : FIRST_MESSAGE}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: {
    gap: spacing.xxs,
  },
  step: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  title: {
    ...typography.stepTitle,
    color: colors.text,
  },
  message: {
    ...typography.secondary,
    color: colors.textSecondary,
  },
});

import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

const STEP_TEXT = 'Paso 2 de 2';
const TITLE = 'Primera actividad';
const MESSAGE =
  'El proyecto ya está creado. Los indicadores salen de los datos de cada actividad: presupuesto, fechas, avance real y costo real.';

/** The heading of the form when it is the second step of creating a project. */
export function FirstActivityIntro() {
  return (
    <View style={styles.intro}>
      <Text style={styles.step}>{STEP_TEXT}</Text>
      <Text style={styles.title} accessibilityRole="header">
        {TITLE}
      </Text>
      <Text style={styles.message}>{MESSAGE}</Text>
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

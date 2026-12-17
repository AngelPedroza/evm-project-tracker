import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

import { CloseIcon } from './CloseIcon';
import { IconButton } from './IconButton';

const CLOSE_LABEL = 'Cancelar';
const BAR_MIN_HEIGHT = 56;
const SUBMIT_MIN_HEIGHT = 36;
const SUBMIT_HIT_SLOP = { top: spacing.sm, bottom: spacing.sm };

type FormSubmit = {
  label: string;
  onPress: () => void;
  /** While it is true the button is disabled, so the form is not sent twice. */
  isSubmitting: boolean;
};

type FormTopBarProps = {
  title: string;
  onClose: () => void;
  /** The main action of the form. Without it the bar shows only the close button and the title. */
  submit?: FormSubmit;
};

/** The bar of a form screen: close on the left, the title and the main action on the right. */
export function FormTopBar({ title, onClose, submit }: FormTopBarProps) {
  return (
    <View style={styles.bar}>
      <IconButton label={CLOSE_LABEL} onPress={onClose}>
        <CloseIcon />
      </IconButton>
      <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
      {submit ? (
        <Pressable
          style={[styles.submit, submit.isSubmitting && styles.submitDisabled]}
          onPress={submit.onPress}
          disabled={submit.isSubmitting}
          hitSlop={SUBMIT_HIT_SLOP}
          accessibilityRole="button"
          accessibilityState={{ disabled: submit.isSubmitting, busy: submit.isSubmitting }}
        >
          <Text style={styles.submitLabel}>{submit.label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: BAR_MIN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  title: {
    ...typography.barTitle,
    flex: 1,
    paddingHorizontal: spacing.xs,
    color: colors.text,
  },
  submit: {
    minHeight: SUBMIT_MIN_HEIGHT,
    marginRight: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: SUBMIT_MIN_HEIGHT / 2,
    backgroundColor: colors.surfaceInverse,
  },
  submitDisabled: {
    backgroundColor: colors.textDisabled,
  },
  submitLabel: {
    ...typography.textButton,
    color: colors.textOnInverse,
  },
});

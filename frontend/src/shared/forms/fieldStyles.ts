import { StyleSheet } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { radius } from '@/shared/theme/spacing';

const FIELD_MIN_HEIGHT = 52;
const FIELD_PADDING_HORIZONTAL = 14;
const FIELD_STATE_BORDER_WIDTH = 2;

/** The grey box shared by text, number and date fields. */
export const fieldBoxStyles = StyleSheet.create({
  box: {
    minHeight: FIELD_MIN_HEIGHT,
    paddingHorizontal: FIELD_PADDING_HORIZONTAL,
    borderRadius: radius.md,
    borderWidth: FIELD_STATE_BORDER_WIDTH,
    borderColor: colors.surfaceMuted,
    backgroundColor: colors.surfaceMuted,
  },
  /** A red line under the box. */
  invalid: {
    borderBottomColor: colors.danger,
  },
  /** A dark ring around the box being edited. */
  focused: {
    borderColor: colors.text,
  },
});

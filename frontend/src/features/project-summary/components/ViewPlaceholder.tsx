import { StyleSheet, View } from 'react-native';

import { colors } from '@/shared/theme/colors';
import { radius } from '@/shared/theme/spacing';

type ViewPlaceholderProps = {
  /** Read by screen readers in place of the view. */
  label: string;
  /** Height the real view takes in the design, so the screen layout does not move. */
  height: number;
};

/** Holds the place of a summary view that is not built yet. */
export function ViewPlaceholder({ label, height }: ViewPlaceholderProps) {
  return <View accessible accessibilityLabel={label} style={[styles.placeholder, { height }]} />;
}

const styles = StyleSheet.create({
  placeholder: {
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceSubtle,
  },
});

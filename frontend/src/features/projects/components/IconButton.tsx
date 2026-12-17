import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { MIN_TOUCH_TARGET, radius } from '@/shared/theme/spacing';

type IconButtonProps = {
  /** What screen readers say, for example "Volver". */
  label: string;
  onPress: () => void;
  children: ReactNode;
};

/** A button that shows only an icon, with the minimum touch area. */
export function IconButton({ label, onPress, children }: IconButtonProps) {
  return (
    <Pressable
      style={styles.button}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: MIN_TOUCH_TARGET,
    height: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
});

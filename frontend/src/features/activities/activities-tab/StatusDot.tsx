import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

import { TONE_STYLES } from './statusTone';
import type { StatusTone } from './statusTone';

const DOT_SIZE = 18;
const ICON_FONT_SIZE = 9;

type StatusDotProps = {
  tone: StatusTone;
};

/** The round mark of a status, with its icon. The text goes next to it. */
export function StatusDot({ tone }: StatusDotProps) {
  const { icon, markColor } = TONE_STYLES[tone];

  return (
    <View style={[styles.dot, { backgroundColor: markColor }]}>
      <Text style={styles.icon} accessible={false}>
        {icon}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    color: colors.textOnInverse,
    fontSize: ICON_FONT_SIZE,
    lineHeight: ICON_FONT_SIZE,
  },
});

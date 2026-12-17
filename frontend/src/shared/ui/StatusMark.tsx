import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

import { type StatusTone, TONE_STYLES } from './statusTone';

const MARK_SIZE = 18;
const ICON_FONT_SIZE = 9;

type StatusMarkProps = {
  tone: StatusTone;
};

/** The round mark with the status icon that goes before a status text. */
export function StatusMark({ tone }: StatusMarkProps) {
  const { icon, markColor } = TONE_STYLES[tone];

  return (
    <View style={[styles.mark, { backgroundColor: markColor }]}>
      <Text style={styles.icon} accessible={false}>
        {icon}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    width: MARK_SIZE,
    height: MARK_SIZE,
    borderRadius: MARK_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    color: colors.textOnInverse,
    fontSize: ICON_FONT_SIZE,
    lineHeight: ICON_FONT_SIZE,
  },
});

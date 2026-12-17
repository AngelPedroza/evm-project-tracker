import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

const MISSING_PARAM_TEXT = 'sin valor';
const SPACING = 16;
const LINK_MIN_HEIGHT = 48;

type PlaceholderLink = {
  label: string;
  onPress: () => void;
};

type PlaceholderScreenProps = {
  title: string;
  params?: Record<string, string | undefined>;
  links: PlaceholderLink[];
};

export function PlaceholderScreen({ title, params = {}, links }: PlaceholderScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {Object.entries(params).map(([name, value]) => (
        <Text key={name} style={styles.text}>
          {`${name}: ${value ?? MISSING_PARAM_TEXT}`}
        </Text>
      ))}
      {links.map((link) => (
        <Pressable
          key={link.label}
          accessibilityRole="button"
          onPress={link.onPress}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>{link.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontWeight: '600',
    marginBottom: SPACING,
  },
  text: {
    color: colors.text,
  },
  link: {
    minHeight: LINK_MIN_HEIGHT,
    justifyContent: 'center',
  },
  linkLabel: {
    color: colors.text,
    textDecorationLine: 'underline',
  },
});

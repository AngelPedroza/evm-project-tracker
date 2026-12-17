import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

const SCREEN_TITLE = 'Proyectos';

export function ProjectListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{SCREEN_TITLE}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
  },
});

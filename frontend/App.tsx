import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

const APP_TITLE = 'EVM Project Tracker';
const BACKGROUND_COLOR = '#ffffff';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>{APP_TITLE}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

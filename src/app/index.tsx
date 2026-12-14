import { StyleSheet, Text, View } from 'react-native';
import { APP_NAME } from '@/constants/config';

// Phase 1 placeholder. Replaced by the auth gate in Phase 2.
export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{APP_NAME}</Text>
      <Text style={styles.subtitle}>Phase 1 scaffold complete. Sign-in arrives in Phase 2.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FBF7EE',
  },
  title: { fontSize: 26, fontWeight: '700', color: '#1F4D3A', textAlign: 'center' },
  subtitle: { marginTop: 12, fontSize: 16, color: '#4A4A4A', textAlign: 'center' },
});

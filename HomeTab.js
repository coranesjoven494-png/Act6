import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppContext, themes } from './AppContext';

export default function HomeTab() {
  const { profile, saving } = useContext(AppContext);
  const color = themes[profile.theme];

  if (saving) {
    return (
      <View style={styles.center}>
        <Text style={[styles.saving, { color }]}>Saving...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.card, { borderColor: color }]}>
        <Text style={[styles.name, { color }]}>{profile.name}</Text>
        <Text style={styles.label}>Favorite anime</Text>
        <Text style={styles.value}>{profile.favoriteAnime}</Text>
        <Text style={styles.label}>Favorite Mobile Legends hero</Text>
        <Text style={styles.value}>{profile.favoriteHero}</Text>
      </View>
      <Text style={styles.hint}>Change these in the Profile tab.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  saving: { fontSize: 22, fontWeight: 'bold' },
  card: { borderWidth: 2, borderRadius: 12, padding: 20 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 13, color: '#666666', marginTop: 8 },
  value: { fontSize: 18, color: '#222222' },
  hint: { textAlign: 'center', color: '#888888', marginTop: 16 },
});

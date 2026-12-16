import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { AppContext, themes } from './AppContext';

export default function ProfileTab() {
  const { profile, saving, saveProfile } = useContext(AppContext);
  const [name, setName] = useState(profile.name);
  const [favoriteAnime, setFavoriteAnime] = useState(profile.favoriteAnime);
  const [favoriteHero, setFavoriteHero] = useState(profile.favoriteHero);
  const [theme, setTheme] = useState(profile.theme);
  const [error, setError] = useState('');

  const color = themes[profile.theme];

  const handleSave = () => {
    if (name.trim() === '') {
      setError('Name cannot be empty.');
      return;
    }
    setError('');
    saveProfile({ name, favoriteAnime, favoriteHero, theme });
  };

  if (saving) {
    return (
      <View style={styles.center}>
        <Text style={[styles.saving, { color }]}>Saving...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Favorite anime</Text>
      <TextInput
        style={styles.input}
        value={favoriteAnime}
        onChangeText={setFavoriteAnime}
      />

      <Text style={styles.label}>Favorite Mobile Legends hero</Text>
      <TextInput
        style={styles.input}
        value={favoriteHero}
        onChangeText={setFavoriteHero}
      />

      <Text style={styles.label}>Theme color</Text>
      <View style={styles.row}>
        {Object.keys(themes).map((key) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.themeButton,
              { backgroundColor: themes[key] },
              theme === key && styles.selected,
            ]}
            onPress={() => setTheme(key)}
          >
            <Text style={styles.themeText}>{key}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity
        style={[styles.saveButton, { backgroundColor: color }]}
        onPress={handleSave}
      >
        <Text style={styles.saveText}>Save profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  saving: { fontSize: 22, fontWeight: 'bold' },
  label: { fontSize: 14, color: '#666666', marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginTop: 4,
  },
  row: { flexDirection: 'row', marginTop: 6 },
  themeButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginRight: 10,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  selected: { borderColor: '#222222' },
  themeText: { color: '#FFFFFF', fontWeight: 'bold' },
  error: { color: '#D93025', marginTop: 12 },
  saveButton: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  saveText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});

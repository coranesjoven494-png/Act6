import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const themes = {
  orange: '#FF8A00',
  blue: '#1E6FD9',
};

export function AppProvider({ children }) {
  const [profile, setProfile] = useState({
    name: 'Coranes, Joven V.',
    favoriteAnime: 'Demon Slayer',
    favoriteHero: 'Novaria',
    theme: 'orange, blue',
  });
  const [saving, setSaving] = useState(false);

  const saveProfile = (newProfile) => {
    setSaving(true);
    setTimeout(() => {
      setProfile(newProfile);
      setSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider value={{ profile, saving, saveProfile }}>
      {children}
    </AppContext.Provider>
  );
}

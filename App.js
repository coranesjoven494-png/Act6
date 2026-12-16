import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppProvider, AppContext, themes } from './AppContext';
import HomeTab from './HomeTab';
import ProfileTab from './ProfileTab';

const Tab = createBottomTabNavigator();

function Tabs() {
  const { profile } = useContext(AppContext);
  const color = themes[profile.theme];

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: color,
        headerStyle: { backgroundColor: color },
        headerTintColor: '#FFFFFF',
      }}
    >
      <Tab.Screen name="Home" component={HomeTab} />
      <Tab.Screen name="Profile" component={ProfileTab} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tabs />
      </NavigationContainer>
    </AppProvider>
  );
}

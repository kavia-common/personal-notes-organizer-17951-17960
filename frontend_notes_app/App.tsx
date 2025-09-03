import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { AppProvider } from './src/state/AppState';
import AppNavigator from './src/navigation/AppNavigator';

function Root() {
  const { theme } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar style={theme.mode === 'light' ? 'dark' : 'light'} />
      <AppNavigator />
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider>
        <Root />
      </AppProvider>
    </ThemeProvider>
  );
}

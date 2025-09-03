import React, { createContext, useContext, useMemo, useState } from 'react';
import { DarkTheme, LightTheme, Theme } from './colors';

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: LightTheme,
  toggleTheme: () => {},
});

// PUBLIC_INTERFACE
export const useTheme = (): ThemeContextValue => useContext(ThemeContext);

// PUBLIC_INTERFACE
export const ThemeProvider: React.FC<{ initialMode?: 'light' | 'dark'; children: React.ReactNode }> = ({
  initialMode = 'light',
  children,
}) => {
  const [mode, setMode] = useState<'light' | 'dark'>(initialMode);

  const value = useMemo<ThemeContextValue>(() => {
    return {
      theme: mode === 'light' ? LightTheme : DarkTheme,
      toggleTheme: () => setMode((m) => (m === 'light' ? 'dark' : 'light')),
    };
  }, [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

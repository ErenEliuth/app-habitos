import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type AccentName = 'emerald' | 'blue' | 'purple' | 'rose' | 'amber';
export type ThemeMode = 'light' | 'dark' | 'system';

export const ACCENTS: Record<AccentName, string> = {
  emerald: '#10B981',
  blue: '#3B82F6',
  purple: '#8B5CF6',
  rose: '#F43F5E',
  amber: '#F59E0B',
};

export type Palette = {
  background: string;
  card: string;
  border: string;
  text: string;
  textAlt: string;
  input: string;
  accent: string;
  danger: string;
  success: string;
};

const darkPalette = (accent: string): Palette => ({
  background: '#121212',
  card: '#1E1E1E',
  border: '#333333',
  text: '#FFFFFF',
  textAlt: '#A0A0A0',
  input: '#2A2A2A',
  accent,
  danger: '#EF4444',
  success: '#10B981',
});

const lightPalette = (accent: string): Palette => ({
  background: '#F5F5F5',
  card: '#FFFFFF',
  border: '#E2E2E2',
  text: '#111111',
  textAlt: '#666666',
  input: '#F0F0F0',
  accent,
  danger: '#EF4444',
  success: '#10B981',
});

type ThemeContextType = {
  palette: Palette;
  mode: ThemeMode;
  accent: AccentName;
  setMode: (m: ThemeMode) => void;
  setAccent: (a: AccentName) => void;
};

const ThemeContext = createContext<ThemeContextType>({
  palette: darkPalette(ACCENTS.emerald),
  mode: 'dark',
  accent: 'emerald',
  setMode: () => {},
  setAccent: () => {},
});

const MODE_KEY = 'sanctuary_theme_mode';
const ACCENT_KEY = 'sanctuary_theme_accent';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('dark');
  const [accent, setAccentState] = useState<AccentName>('emerald');

  useEffect(() => {
    AsyncStorage.getItem(MODE_KEY).then((m) => m && setModeState(m as ThemeMode));
    AsyncStorage.getItem(ACCENT_KEY).then((a) => a && setAccentState(a as AccentName));
  }, []);

  const setMode = (m: ThemeMode) => {
    setModeState(m);
    AsyncStorage.setItem(MODE_KEY, m);
  };
  const setAccent = (a: AccentName) => {
    setAccentState(a);
    AsyncStorage.setItem(ACCENT_KEY, a);
  };

  const isDark = mode === 'dark' || (mode === 'system' && system === 'dark');
  const palette = isDark ? darkPalette(ACCENTS[accent]) : lightPalette(ACCENTS[accent]);

  return (
    <ThemeContext.Provider value={{ palette, mode, accent, setMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ColorSchemeName, useColorScheme } from 'react-native';

export interface ThemeColors {
  background: string;
  foreground: string;
  card: string;
  text: string;
  textSecondary: string;
  border: string;
  notification: string;
  primary: string;
  primaryLight: string;
  primaryDisabled: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  shadow: string;
  tabBarActive: string;
  tabBarInactive: string;
  inputBackground: string;
}

interface ThemeContextType {
  theme: 'light' | 'dark';
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

const lightTheme: ThemeColors = {
  background: '#FFFFFF',
  foreground: '#F5F5F5',
  card: '#FFFFFF',
  text: '#000000',
  textSecondary: '#666666',
  border: '#E0E0E0',
  notification: '#FF3B30',
  primary: '#007AFF',
  primaryLight: '#5AC8FA',
  primaryDisabled: '#C7C7CD',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#5AC8FA',
  shadow: '#00000020',
  tabBarActive: '#007AFF',
  tabBarInactive: '#8E8E93',
  inputBackground: '#F5F5F5',
};

const darkTheme: ThemeColors = {
  background: '#000000',
  foreground: '#1C1C1E',
  card: '#1C1C1E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  border: '#38383A',
  notification: '#FF453A',
  primary: '#0A84FF',
  primaryLight: '#64D2FF',
  primaryDisabled: '#4A4A4A',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',
  info: '#64D2FF',
  shadow: '#FFFFFF20',
  tabBarActive: '#0A84FF',
  tabBarInactive: '#8E8E93',
  inputBackground: '#1C1C1E',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: 'light' | 'dark';
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialTheme,
}) => {
  const systemColorScheme = useColorScheme();
  const [theme, setThemeState] = useState<'light' | 'dark'>(
    initialTheme || (systemColorScheme === 'dark' ? 'dark' : 'light')
  );

  const colors = theme === 'dark' ? darkTheme : lightTheme;
  const isDark = theme === 'dark';

  const toggleTheme = () => {
    setThemeState(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider
      value={{ theme, colors, isDark, toggleTheme, setTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

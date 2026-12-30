import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = 'telegram_theme';

type ThemeContextType = {
  selectedColor: string;
  setSelectedColor: (color: string) => void;
  selectedBackground: string;
  setSelectedBackground: (color: string) => void;
  selectedFontSize: number;
  setSelectedFontSize: (size: number) => void;
};

const ThemeSettingsContext = createContext<ThemeContextType | null>(null);

export function ThemeSettingsProvider({ children }: { children: ReactNode }) {
  const [selectedColor, setSelectedColor] = useState('#229ED9');
  const [selectedBackground, setSelectedBackground] = useState('#E8EEF2');
  const [selectedFontSize, setSelectedFontSize] = useState(16);
  const [isReady, setIsReady] = useState(false);

  // load the saved theme once
  useEffect(() => {
    async function load() {
      try {
        const data = await AsyncStorage.getItem(THEME_KEY);
        if (data) {
          const saved = JSON.parse(data);
          setSelectedColor(saved.selectedColor);
          setSelectedBackground(saved.selectedBackground);
          setSelectedFontSize(saved.selectedFontSize);
        }
      } catch (error) {
        console.log('Error loading theme:', error);
      }
      setIsReady(true);
    }
    load();
  }, []);

  // save every time the theme changes
  useEffect(() => {
    if (isReady) {
      AsyncStorage.setItem(
        THEME_KEY,
        JSON.stringify({ selectedColor, selectedBackground, selectedFontSize })
      ).catch((error) => console.log('Error saving theme:', error));
    }
  }, [selectedColor, selectedBackground, selectedFontSize, isReady]);

  return (
    <ThemeSettingsContext.Provider
      value={{
        selectedColor,
        setSelectedColor,
        selectedBackground,
        setSelectedBackground,
        selectedFontSize,
        setSelectedFontSize,
      }}
    >
      {children}
    </ThemeSettingsContext.Provider>
  );
}

export function useThemeSettings() {
  const context = useContext(ThemeSettingsContext);
  if (!context) {
    throw new Error('useThemeSettings must be inside ThemeSettingsProvider');
  }
  return context;
}
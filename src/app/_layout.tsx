import { Stack, DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import { ThemeSettingsProvider } from '../context/ThemeContext';
import { ChatProvider } from '../context/ChatContext';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <ThemeSettingsProvider>
        <ChatProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
            }}
          />
        </ChatProvider>
      </ThemeSettingsProvider>
    </ThemeProvider>
  );
}
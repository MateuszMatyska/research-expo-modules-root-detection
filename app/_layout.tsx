import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import JailMonkey from 'jail-monkey';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import * as ExitModule from '@/modules/exit-module';
import { useEffect, useState } from 'react';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [status, setStatus] = useState<string>('Is Not Rooted or Jailbroken')

  useEffect(() => {
    if (!JailMonkey.isJailBroken()) {
      setTimeout(() => {
        setStatus('Is Rooted or Jailbroken')
        ExitModule.closeApp();
      }, 2000);
    }
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} initialParams={{status: status }}  />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

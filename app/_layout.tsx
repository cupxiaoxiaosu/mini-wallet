import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../polyfills';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="modal" 
          options={{ 
            presentation: 'modal', 
            title: '模态框',
            headerBackTitle: '返回'
          }} 
        />
        <Stack.Screen 
          name="transfer" 
          options={{ 
            title: '转账',
            headerBackTitle: '返回'
          }} 
        />
        <Stack.Screen 
          name="history" 
          options={{ 
            title: '交易历史',
            headerBackTitle: '返回'
          }} 
        />
        <Stack.Screen 
          name="receive" 
          options={{ 
            title: '接收',
            headerBackTitle: '返回'
          }} 
        />
        <Stack.Screen 
          name="dapp-browser" 
          options={{ 
            title: 'DApp 浏览器',
            headerBackTitle: '返回'
          }} 
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

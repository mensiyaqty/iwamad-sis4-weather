import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';
import { useTheme } from '../src/theme';

const queryClient = new QueryClient();

function RootNavigator() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTintColor: theme.colors.text,
          headerTitleStyle: {
            fontFamily: theme.fontFamily,
            fontSize: theme.fontSizes.lg,
            fontWeight: '600',
          },
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Weather Forecast' }} />
        <Stack.Screen name="weather/[city]" options={{ title: 'Forecast' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <RootNavigator />
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}
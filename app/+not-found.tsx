import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text
        style={[
          styles.title,
          {
            color: theme.colors.text,
            fontSize: theme.fontSizes.xl,
            fontFamily: theme.fontFamily,
          },
        ]}
      >
        Page not found
      </Text>
      <Link
        href="/"
        style={[
          styles.link,
          {
            color: theme.colors.primary,
            fontSize: theme.fontSizes.md,
            fontFamily: theme.fontFamily,
          },
        ]}
      >
        Go back to home
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  title: {
    fontWeight: '700',
  },
  link: {
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
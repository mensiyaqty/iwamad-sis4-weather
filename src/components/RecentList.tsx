import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

export function RecentList() {
  const { recent, remove } = useRecentSearches();
  const router = useRouter();
  const theme = useTheme();

  if (recent.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.heading,
          {
            color: theme.colors.text,
            fontSize: theme.fontSizes.lg,
            fontFamily: theme.font,
          },
        ]}
      >
        Recent searches
      </Text>
      <Text
        style={[
          styles.hint,
          {
            color: theme.colors.muted,
            fontSize: theme.fontSizes.sm,
            fontFamily: theme.font,
          },
        ]}
      >
        Tap to search again · Long-press to remove
      </Text>

      <View style={styles.list}>
        {recent.map((city) => (
          <Pressable
            key={city}
            onPress={() => router.push(`/weather/${encodeURIComponent(city)}`)}
            onLongPress={() => remove(city)}
            style={({ pressed }) => [
              styles.item,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.fontSizes.md,
                fontFamily: theme.font,
              }}
            >
              {city}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    width: '100%',
  },
  heading: {
    fontWeight: '600',
    marginBottom: 4,
  },
  hint: {
    marginBottom: 12,
  },
  list: {
    gap: 8,
  },
  item: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
});

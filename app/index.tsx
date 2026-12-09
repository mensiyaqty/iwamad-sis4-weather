import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { RecentList } from '../src/components/RecentList';
import { useTheme } from '../src/theme';

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState('');
  const router = useRouter();
  const theme = useTheme();

  const handleSearch = () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError('Please enter a city name');
      return;
    }
    setValidationError('');
    router.push(`/weather/${encodeURIComponent(trimmed)}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text
        style={[
          styles.heading,
          {
            color: theme.colors.text,
            fontSize: theme.fontSizes.xl,
            fontFamily: theme.fontFamily,
          },
        ]}
      >
        Check the weather
      </Text>

      <View style={styles.searchRow}>
        <TextInput
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (validationError) setValidationError('');
          }}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          placeholder="Enter city (e.g. Almaty)"
          placeholderTextColor={theme.colors.textSecondary}
          autoCapitalize="words"
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.surface,
              color: theme.colors.text,
              borderColor: validationError ? theme.colors.error : theme.colors.border,
              fontSize: theme.fontSizes.md,
              fontFamily: theme.fontFamily,
            },
          ]}
        />
        <Pressable
          onPress={handleSearch}
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
        >
          <Text
            style={[
              styles.buttonText,
              {
                color: theme.colors.primaryText,
                fontSize: theme.fontSizes.md,
                fontFamily: theme.fontFamily,
              },
            ]}
          >
            Search
          </Text>
        </Pressable>
      </View>

      {validationError ? (
        <Text
          style={[
            styles.errorText,
            {
              color: theme.colors.error,
              fontSize: theme.fontSizes.sm,
              fontFamily: theme.fontFamily,
            },
          ]}
        >
          {validationError}
        </Text>
      ) : null}

      <RecentList
        onSelect={(city) => {
          setQuery(city);
          setValidationError('');
          router.push(`/weather/${encodeURIComponent(city)}`);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontWeight: '700',
    marginBottom: 16,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  buttonText: {
    fontWeight: '600',
  },
  errorText: {
    marginTop: 8,
    fontWeight: '500',
  },
});
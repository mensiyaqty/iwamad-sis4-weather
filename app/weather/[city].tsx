import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme } from '../../src/theme';

export default function WeatherScreen() {
  const { city } = useLocalSearchParams<{ city: string }>();
  const decodedCity = typeof city === 'string' ? decodeURIComponent(city) : '';
  const router = useRouter();
  const theme = useTheme();
  const { add } = useRecentSearches();

  const { data, error, isPending, isRefetching, refetch } =
    useCityWeather(decodedCity);

  useEffect(() => {
    if (data) {
      add(data.city.name);
    }
  }, [data]);

  const headerTitle = data?.city.name || decodedCity || 'Weather';

  return (
    <>
      <Stack.Screen options={{ title: headerTitle }} />
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { backgroundColor: theme.colors.background },
        ]}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching && !isPending}
            onRefresh={() => refetch()}
            tintColor={theme.colors.primary}
          />
        }
      >
        {isPending ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text
              style={[
                styles.statusText,
                {
                  color: theme.colors.text,
                  fontSize: theme.fontSizes.lg,
                  fontFamily: theme.fontFamily,
                },
              ]}
            >
              Loading weather
            </Text>
          </View>
        ) : error ? (
          <View style={styles.centerBox}>
            {error.message === 'City not found' ? (
              <>
                <Text
                  style={[
                    styles.statusText,
                    {
                      color: theme.colors.error,
                      fontSize: theme.fontSizes.lg,
                      fontFamily: theme.fontFamily,
                    },
                  ]}
                >
                  City not found
                </Text>
                <Pressable
                  onPress={() => router.back()}
                  style={[
                    styles.actionButton,
                    { backgroundColor: theme.colors.primary },
                  ]}
                >
                  <Text
                    style={[
                      styles.actionButtonText,
                      {
                        color: theme.colors.primaryText,
                        fontSize: theme.fontSizes.md,
                        fontFamily: theme.fontFamily,
                      },
                    ]}
                  >
                    Back to search
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text
                  style={[
                    styles.statusText,
                    {
                      color: theme.colors.error,
                      fontSize: theme.fontSizes.lg,
                      fontFamily: theme.fontFamily,
                    },
                  ]}
                >
                  Could not load the weather
                </Text>
                <Pressable
                  onPress={() => refetch()}
                  style={[
                    styles.actionButton,
                    { backgroundColor: theme.colors.primary },
                  ]}
                >
                  <Text
                    style={[
                      styles.actionButtonText,
                      {
                        color: theme.colors.primaryText,
                        fontSize: theme.fontSizes.md,
                        fontFamily: theme.fontFamily,
                      },
                    ]}
                  >
                    Retry
                  </Text>
                </Pressable>
              </>
            )}
          </View>
        ) : data ? (
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.cityName,
                {
                  color: theme.colors.text,
                  fontSize: theme.fontSizes.xl,
                  fontFamily: theme.fontFamily,
                },
              ]}
            >
              {data.city.name}
              {data.city.country ? `, ${data.city.country}` : ''}
            </Text>

            <Text
              style={[
                styles.temperature,
                {
                  color: theme.colors.primary,
                  fontSize: theme.fontSizes.hero,
                  fontFamily: theme.fontFamily,
                },
              ]}
            >
              {Math.round(data.current.temperature)}°C
            </Text>

            <Text
              style={[
                styles.condition,
                {
                  color: theme.colors.text,
                  fontSize: theme.fontSizes.lg,
                  fontFamily: theme.fontFamily,
                },
              ]}
            >
              {describeWeather(data.current.weatherCode)}
            </Text>

            <View
              style={[
                styles.metricBox,
                { backgroundColor: theme.colors.surfaceAlt },
              ]}
            >
              <Text
                style={[
                  styles.metricLabel,
                  {
                    color: theme.colors.textSecondary,
                    fontSize: theme.fontSizes.sm,
                    fontFamily: theme.fontFamily,
                  },
                ]}
              >
                Humidity
              </Text>
              <Text
                style={[
                  styles.metricValue,
                  {
                    color: theme.colors.text,
                    fontSize: theme.fontSizes.lg,
                    fontFamily: theme.fontFamily,
                  },
                ]}
              >
                {data.current.humidity}%
              </Text>
            </View>
          </View>
        ) : null}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  centerBox: {
    alignItems: 'center',
    gap: 14,
  },
  statusText: {
    fontWeight: '600',
    textAlign: 'center',
  },
  actionButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 4,
  },
  actionButtonText: {
    fontWeight: '600',
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  cityName: {
    fontWeight: '700',
    textAlign: 'center',
  },
  temperature: {
    fontWeight: '700',
    marginVertical: 4,
  },
  condition: {
    fontWeight: '600',
  },
  metricBox: {
    marginTop: 12,
    width: '100%',
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricLabel: {
    fontWeight: '500',
  },
  metricValue: {
    fontWeight: '700',
  },
});
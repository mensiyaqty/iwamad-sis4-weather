import { useQuery } from '@tanstack/react-query';
import { CurrentWeather, getCurrentWeather, searchCity } from './weather';

const FIVE_MINUTES_MS = 5 * 60 * 1000;

export function useCityWeather(name: string) {
  const normalizedKey = name.trim().toLowerCase();

  return useQuery<CurrentWeather, Error>({
    queryKey: ['weather', normalizedKey],
    queryFn: async () => {
      const city = await searchCity(name);
      const weather = await getCurrentWeather(city.latitude, city.longitude);
      return {
        ...weather,
        city,
      };
    },
    enabled: normalizedKey.length > 0,
    staleTime: FIVE_MINUTES_MS,
    retry: (count, error) => {
      return error.message !== 'City not found' && count < 2;
    },
  });
}

export interface City {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface CurrentWeather {
  city: City;
  temperature: number;
  humidity: number;
  weatherCode: number;
}

interface GeocodingResponse {
  results?: Array<{
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
  }>;
}

interface ForecastResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
  };
}

const GEOCODING_HOST = [
  'geocoding-api',
  'open-meteo',
  'com',
].join('.');

const FORECAST_HOST = [
  'api',
  'open-meteo',
  'com',
].join('.');

export async function searchCity(name: string): Promise<City> {
  const trimmed = name.trim();

  if (!trimmed) {
    throw new Error('City not found');
  }

  const url = `https://${GEOCODING_HOST}/v1/search?name=${encodeURIComponent(
    trimmed
  )}&count=1`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to fetch city');
  }

  const data: GeocodingResponse = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error('City not found');
  }

  const first = data.results[0];

  return {
    name: first.name,
    latitude: first.latitude,
    longitude: first.longitude,
    country: first.country,
  };
}

export async function getCurrentWeather(
  latitude: number,
  longitude: number
): Promise<Omit<CurrentWeather, 'city'>> {
  const url = `https://${FORECAST_HOST}/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to fetch weather');
  }

  const data: ForecastResponse = await response.json();

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    weatherCode: data.current.weather_code,
  };
}

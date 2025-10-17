import type { WeatherData } from '../types';

export async function fetchWeather(): Promise<WeatherData> {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  if (!apiKey) {
    return {
      temperature: 24,
      condition: 'Partly Cloudy',
      icon: 'cloud-sun'
    };
  }

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=auto:ip`
    );

    if (!response.ok) {
      throw new Error('Weather fetch failed');
    }

    const data = await response.json();

    return {
      temperature: Math.round(data.current.temp_c),
      condition: data.current.condition.text,
      icon: getWeatherIcon(data.current.condition.code)
    };
  } catch (error) {
    console.error('Weather API error:', error);
    return {
      temperature: 24,
      condition: 'Partly Cloudy',
      icon: 'cloud-sun'
    };
  }
}

function getWeatherIcon(code: number): string {
  if (code === 1000) return 'sun';
  if ([1003, 1006].includes(code)) return 'cloud-sun';
  if ([1009, 1030, 1135, 1147].includes(code)) return 'cloud';
  if ([1063, 1180, 1183, 1186, 1189, 1192, 1195, 1240, 1243, 1246].includes(code)) return 'cloud-rain';
  if ([1066, 1114, 1210, 1213, 1216, 1219, 1222, 1225, 1255, 1258].includes(code)) return 'cloud-snow';
  if ([1087, 1273, 1276, 1279, 1282].includes(code)) return 'cloud-lightning';
  return 'cloud-sun';
}

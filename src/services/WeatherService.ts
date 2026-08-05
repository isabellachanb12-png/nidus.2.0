import { APP_CONFIG } from '../config/app.config';

export interface WeatherData {
  city: string;
  state: string;
  temperature: number;
  condition: string;
  humidity?: number;
  windSpeed?: number;
  isRealTime: boolean;
}

export class WeatherService {
  public static async getMeridaWeather(): Promise<WeatherData> {
    try {
      const response = await fetch(APP_CONFIG.weatherApiUrl, {
        next: { revalidate: 300 } // cache for 5 minutes
      });

      if (!response.ok) {
        throw new Error('Weather API request failed');
      }

      const data = await response.json();
      const current = data.current_weather;
      
      const weatherCode = current?.weathercode ?? 0;
      const condition = WeatherService.interpretWeatherCode(weatherCode);

      return {
        city: APP_CONFIG.city,
        state: APP_CONFIG.state,
        temperature: Math.round(current?.temperature ?? 31),
        condition,
        windSpeed: current?.windspeed ?? 12,
        isRealTime: true,
      };
    } catch (error) {
      console.warn('Using fallback Mérida weather data due to API error:', error);
      return {
        city: APP_CONFIG.city,
        state: APP_CONFIG.state,
        temperature: 32,
        condition: 'Soleado y Cálido ☀️',
        humidity: 65,
        windSpeed: 14,
        isRealTime: false,
      };
    }
  }

  private static interpretWeatherCode(code: number): string {
    if (code === 0) return 'Soleado y despejado ☀️';
    if (code >= 1 && code <= 3) return 'Parcialmente nublado ⛅';
    if (code >= 45 && code <= 48) return 'Niebla / Neblina 🌫️';
    if (code >= 51 && code <= 67) return 'Lluvia ligera / Llovizna 🌧️';
    if (code >= 80 && code <= 82) return 'Chubascos tropicales ⛈️';
    return 'Clima cálido tropical 🌴';
  }
}

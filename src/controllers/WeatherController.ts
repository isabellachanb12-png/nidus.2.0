import { WeatherService } from '../services/WeatherService';

export class WeatherController {
  public static async handleGetWeather() {
    const weather = await WeatherService.getMeridaWeather();
    return {
      success: true,
      weather,
    };
  }
}

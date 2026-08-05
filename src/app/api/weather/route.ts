import { NextResponse } from 'next/server';
import { WeatherController } from '@/controllers/WeatherController';

export async function GET() {
  const result = await WeatherController.handleGetWeather();
  return NextResponse.json(result);
}

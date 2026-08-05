import { NextResponse } from 'next/server';
import { WeatherController } from '@/controllers/WeatherController';
import { getSessionStudent } from '@/lib/auth';

export async function GET() {
  if (!await getSessionStudent()) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
  const result = await WeatherController.handleGetWeather();
  return NextResponse.json(result);
}

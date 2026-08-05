import { NextResponse } from 'next/server';
import { AlertsController } from '@/controllers/AlertsController';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const result = AlertsController.handleGetAlerts(category);
  return NextResponse.json(result);
}

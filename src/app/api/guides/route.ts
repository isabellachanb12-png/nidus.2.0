import { NextResponse } from 'next/server';
import { GuidesController } from '@/controllers/GuidesController';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const result = GuidesController.handleGetGuides(category);
  return NextResponse.json(result);
}

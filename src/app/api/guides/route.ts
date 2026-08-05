import { NextResponse } from 'next/server';
import { GuidesController } from '@/controllers/GuidesController';
import { getSessionStudent } from '@/lib/auth';

export async function GET(request: Request) {
  if (!await getSessionStudent()) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const result = GuidesController.handleGetGuides(category);
  return NextResponse.json(result);
}

import { NextResponse } from 'next/server';
import { PlacesController } from '@/controllers/PlacesController';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const query = searchParams.get('q') || undefined;

  const result = PlacesController.handleGetPlaces(category, query);
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { placeId, userName, rating, comment } = body;
    const result = PlacesController.handleAddReview(placeId, userName, rating, comment);
    
    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ success: false, error: 'Error agregando reseña' }, { status: 500 });
  }
}

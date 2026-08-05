import { NextResponse } from 'next/server';
import { PlacesController } from '@/controllers/PlacesController';
import { getSessionStudent } from '@/lib/auth';
import { PlaceInterest, BudgetLevel, SecurityLevel } from '@/models/Place';

export async function GET(request: Request) {
  if (!await getSessionStudent()) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
  const { searchParams } = new URL(request.url);

  const isRandom = searchParams.get('random') === 'true';
  const category = searchParams.get('category') || undefined;
  const interest = (searchParams.get('interest') || undefined) as PlaceInterest | undefined;
  const budget = (searchParams.get('budget') || undefined) as BudgetLevel | undefined;
  const securityLevel = (searchParams.get('security') || undefined) as SecurityLevel | undefined;
  const hasDiscount = searchParams.get('discount') === 'true';
  const query = searchParams.get('q') || undefined;

  if (isRandom) {
    const result = PlacesController.handleGetRandomPlace({ interest, budget, securityLevel });
    return NextResponse.json(result);
  }

  const result = PlacesController.handleGetPlaces({
    category,
    interest,
    budget,
    securityLevel,
    hasDiscount,
    query
  });
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  try {
    if (!await getSessionStudent()) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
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

import { NextResponse } from 'next/server';
import { getSessionStudent } from '@/lib/auth';
import { ActivitiesService } from '@/services/ActivitiesService';
import { CreateActivityInput } from '@/models/Activity';

export async function GET(request: Request) {
  const student = await getSessionStudent();
  if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const activities = ActivitiesService.getActivities(category);

  return NextResponse.json({
    success: true,
    activities,
    currentStudentId: student.id
  });
}

export async function POST(request: Request) {
  try {
    const student = await getSessionStudent();
    if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });

    const body: CreateActivityInput = await request.json();
    if (!body.title || !body.description || !body.date || !body.time || !body.location || !body.maxSpots) {
      return NextResponse.json({ success: false, error: 'Faltan campos obligatorios' }, { status: 400 });
    }

    const activity = ActivitiesService.createActivity(body, student);
    return NextResponse.json({ success: true, activity });
  } catch {
    return NextResponse.json({ success: false, error: 'Error creando la actividad' }, { status: 500 });
  }
}

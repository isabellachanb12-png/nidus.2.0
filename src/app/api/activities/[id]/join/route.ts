import { NextResponse } from 'next/server';
import { getSessionStudent } from '@/lib/auth';
import { ActivitiesService } from '@/services/ActivitiesService';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const student = await getSessionStudent();
    if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });

    const params = await context.params;
    const updated = ActivitiesService.toggleJoinActivity(params.id, student.id);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Actividad no encontrada' }, { status: 404 });
    }

    return NextResponse.json({ success: true, activity: updated });
  } catch {
    return NextResponse.json({ success: false, error: 'Error actualizando suscripción' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { getSessionStudent } from '@/lib/auth';
import { NotificationsService } from '@/services/NotificationsService';

export async function GET() {
  const student = await getSessionStudent();
  if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });

  const notifications = NotificationsService.getNotifications();
  return NextResponse.json({ success: true, notifications });
}

export async function POST(request: Request) {
  try {
    const student = await getSessionStudent();
    if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });

    const body = await request.json();
    if (body.id) {
      NotificationsService.markAsRead(body.id);
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, error: 'Error actualizando notificación' }, { status: 500 });
  }
}

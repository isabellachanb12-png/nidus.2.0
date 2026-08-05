import { NextResponse } from 'next/server';
import { getSessionStudent } from '@/lib/auth';
import { StudentService } from '@/services/StudentService';

export async function GET() {
  const student = await getSessionStudent();
  if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });

  return NextResponse.json({ success: true, student });
}

export async function PUT(request: Request) {
  try {
    const student = await getSessionStudent();
    if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });

    const body = await request.json();
    const updated = StudentService.updateStudent(student.id, body);
    
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Estudiante no encontrado' }, { status: 404 });
    }

    return NextResponse.json({ success: true, student: updated });
  } catch {
    return NextResponse.json({ success: false, error: 'Error actualizando el perfil' }, { status: 500 });
  }
}

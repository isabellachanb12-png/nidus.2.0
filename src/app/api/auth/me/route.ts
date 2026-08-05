import { NextResponse } from 'next/server';
import { getSessionStudent } from '@/lib/auth';

export async function GET() {
  const student = await getSessionStudent();
  return NextResponse.json({ success: !!student, student }, { status: student ? 200 : 401 });
}

import { NextResponse } from 'next/server';
import { AuthController } from '@/controllers/AuthController';
import { createSession, SESSION_COOKIE } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const result = AuthController.handleLogin(email || '', password || '');
    if (!result.success || !result.student) return NextResponse.json(result, { status: 401 });
    const response = NextResponse.json(result);
    response.cookies.set(SESSION_COOKIE, createSession(result.student.email), { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7 });
    return response;
  } catch {
    return NextResponse.json({ success: false, error: 'No fue posible iniciar sesión.' }, { status: 400 });
  }
}

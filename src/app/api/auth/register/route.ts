import { NextResponse } from 'next/server';
import { AuthController } from '@/controllers/AuthController';
import { createSession, SESSION_COOKIE } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = AuthController.handleRegister(body);
    
    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }

    const response = NextResponse.json(result, { status: 201 });
    response.cookies.set(SESSION_COOKIE, createSession(result.student!.email), { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7 });
    return response;
  } catch {
    return NextResponse.json({ success: false, error: 'Error procesando el registro' }, { status: 500 });
  }
}

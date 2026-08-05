import { NextResponse } from 'next/server';
import { AuthController } from '@/controllers/AuthController';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = AuthController.handleRegister(body);
    
    if (!result.success) {
      return NextResponse.json(result, { status: 400 });
    }

    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, error: 'Error procesando el registro' }, { status: 500 });
  }
}

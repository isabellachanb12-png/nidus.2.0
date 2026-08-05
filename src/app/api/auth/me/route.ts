import { NextResponse } from 'next/server';
import { AuthController } from '@/controllers/AuthController';

export async function GET() {
  const result = AuthController.handleGetCurrentUser();
  return NextResponse.json(result);
}

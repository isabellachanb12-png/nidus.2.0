import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'crypto';
import type { Student } from '@/models/Student';

export const SESSION_COOKIE = 'nidus_session';
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;
const SESSION_SECRET = process.env.NIDUS_SESSION_SECRET ?? 'nidus-local-development-secret-change-before-production';

type SessionPayload = {
  student: Student;
  expiresAt: number;
};

function sign(payload: string) {
  return createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
}

export async function getSessionStudent() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;

  const expectedSignature = sign(payload);
  if (signature.length !== expectedSignature.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
    return null;
  }

  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as SessionPayload;
    return session.expiresAt > Date.now() ? session.student : null;
  } catch {
    return null;
  }
}

export function createSession(student: Student) {
  const payload = Buffer.from(JSON.stringify({
    student,
    expiresAt: Date.now() + SESSION_DURATION_SECONDS * 1000,
  })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export { SESSION_DURATION_SECONDS };

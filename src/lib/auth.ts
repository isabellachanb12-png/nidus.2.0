import { cookies } from 'next/headers';
import { db } from '@/db/storage';

export const SESSION_COOKIE = 'nidus_session';

export async function getSessionStudent() {
  const cookieStore = await cookies();
  return db.getStudentBySession(cookieStore.get(SESSION_COOKIE)?.value);
}

export function createSession(email: string) {
  return db.createSession(email);
}

export async function destroySession() {
  const cookieStore = await cookies();
  db.deleteSession(cookieStore.get(SESSION_COOKIE)?.value);
}

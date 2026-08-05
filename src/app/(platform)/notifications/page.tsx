import { NotificationsSection } from '@/components/notifications/NotificationsSection';
import { getSessionStudent } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function NotificationsPage() {
  const student = await getSessionStudent();
  if (!student) redirect('/login');
  return <NotificationsSection />;
}

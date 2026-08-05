import { ProfileSection } from '@/components/profile/ProfileSection';
import { getSessionStudent } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function ProfilePage() {
  const student = await getSessionStudent();
  if (!student) redirect('/login');
  return <ProfileSection student={student} />;
}

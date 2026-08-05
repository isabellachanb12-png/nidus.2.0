import { redirect } from 'next/navigation';
import { getSessionStudent } from '@/lib/auth';
import { AppShell } from '@/components/layout/AppShell';

export default async function PlatformLayout({ children }: LayoutProps<'/'>) {
  const student = await getSessionStudent();
  if (!student) redirect('/login');
  return <AppShell student={student}>{children}</AppShell>;
}

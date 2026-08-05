import { DiscoverSection } from '@/components/discover/DiscoverSection';
import { getSessionStudent } from '@/lib/auth';
export default async function DiscoverPage() { const student = await getSessionStudent(); return <DiscoverSection studentName={student?.firstName || 'Estudiante'} />; }

import { CommunitySection } from '@/components/community/CommunitySection';
import { getSessionStudent } from '@/lib/auth';
export default async function CommunityPage() { const student = await getSessionStudent(); return <CommunitySection studentName={`${student?.firstName || 'Estudiante'} ${student?.lastName || ''}`} studentUniversity={student?.university || ''} />; }

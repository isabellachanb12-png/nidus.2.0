import { NextResponse } from 'next/server';
import { CommunityController } from '@/controllers/CommunityController';
import { getSessionStudent } from '@/lib/auth';

export async function GET(request: Request) {
  const student = await getSessionStudent();
  if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type'); // 'posts', 'mentors', 'groups', 'interest-groups', 'uni-groups'
  const category = searchParams.get('category') || undefined;
  const university = searchParams.get('university') || undefined;
  const query = searchParams.get('q') || undefined;

  if (type === 'mentors') {
    const result = CommunityController.handleGetMentors(university, undefined, query);
    return NextResponse.json(result);
  }

  if (type === 'groups') {
    const groupType = (searchParams.get('groupType') as 'interest' | 'university' | undefined) || undefined;
    const result = CommunityController.handleGetGroups(groupType);
    return NextResponse.json({ ...result, currentStudentId: student.id });
  }

  const result = CommunityController.handleGetPosts(category, query);
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  try {
    const student = await getSessionStudent();
    if (!student) return NextResponse.json({ success: false, error: 'No autorizado' }, { status: 401 });
    const body = await request.json();
    const { action, postId, comment, authorName, authorUniversity, authorDegree, category, title, content, communityId, tags, groupId } = body;

    if (action === 'comment') {
      const result = CommunityController.handleAddComment(postId, comment);
      return NextResponse.json(result);
    }

    if (action === 'join-group') {
      const result = CommunityController.handleToggleJoinGroup(groupId, student.id);
      return NextResponse.json(result);
    }

    const result = CommunityController.handleCreatePost({
      authorName: authorName || `${student.firstName} ${student.lastName}`,
      authorUniversity: authorUniversity || student.university,
      authorDegree: authorDegree || student.degree,
      category: category || 'general',
      title,
      content,
      communityId,
      tags
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ success: false, error: 'Error en la comunidad' }, { status: 500 });
  }
}

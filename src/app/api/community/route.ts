import { NextResponse } from 'next/server';
import { CommunityController } from '@/controllers/CommunityController';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type'); // 'posts' or 'mentors'
  const category = searchParams.get('category') || undefined;
  const university = searchParams.get('university') || undefined;
  const query = searchParams.get('q') || undefined;

  if (type === 'mentors') {
    const result = CommunityController.handleGetMentors(university, undefined, query);
    return NextResponse.json(result);
  }

  const result = CommunityController.handleGetPosts(category, query);
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, postId, comment, authorName, authorUniversity, category, title, content } = body;

    if (action === 'comment') {
      const result = CommunityController.handleAddComment(postId, comment);
      return NextResponse.json(result);
    }

    const result = CommunityController.handleCreatePost({
      authorName,
      authorUniversity: authorUniversity || 'UADY',
      category: category || 'general',
      title,
      content,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ success: false, error: 'Error en la comunidad' }, { status: 500 });
  }
}

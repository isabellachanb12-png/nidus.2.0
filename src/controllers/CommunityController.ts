import { CommunityService } from '../services/CommunityService';
import { ForumPost } from '../models/Community';

export class CommunityController {
  public static handleGetPosts(category?: string, query?: string) {
    const posts = CommunityService.getForumPosts(category, query);
    return { success: true, posts };
  }

  public static handleCreatePost(postData: { authorName: string; authorUniversity: string; authorDegree?: string; category: ForumPost['category']; title: string; content: string; communityId?: string; tags?: string[] }) {
    if (!postData.authorName || !postData.title || !postData.content) {
      return { success: false, error: 'Título, contenido y autor son obligatorios' };
    }
    const post = CommunityService.createPost(postData);
    return { success: true, post };
  }

  public static handleAddComment(postId: string, commentData: { authorName: string; authorUniversity: string; content: string }) {
    if (!commentData.authorName || !commentData.content) {
      return { success: false, error: 'El contenido del comentario es obligatorio' };
    }
    const post = CommunityService.addComment(postId, commentData);
    return { success: !!post, post };
  }

  public static handleGetGroups(type?: 'interest' | 'university') {
    const groups = CommunityService.getCommunityGroups(type);
    return { success: true, groups };
  }

  public static handleToggleJoinGroup(groupId: string, studentId: string) {
    const group = CommunityService.toggleJoinGroup(groupId, studentId);
    return { success: !!group, group };
  }

  public static handleGetMentors(university?: string, major?: string, query?: string) {
    const mentors = CommunityService.searchMentors(university, major, query);
    return { success: true, mentors };
  }
}

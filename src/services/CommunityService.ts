import { db } from '../db/storage';
import { ForumPost, Mentor, CommunityGroup } from '../models/Community';

export class CommunityService {
  public static getForumPosts(category?: string, query?: string): ForumPost[] {
    return db.getForumPosts(query, category);
  }

  public static createPost(postData: { authorName: string; authorUniversity: string; authorDegree?: string; category: ForumPost['category']; title: string; content: string; communityId?: string; tags?: string[] }): ForumPost {
    return db.addForumPost(postData);
  }

  public static addComment(postId: string, comment: { authorName: string; authorUniversity: string; content: string }): ForumPost | null {
    return db.addPostComment(postId, comment);
  }

  public static getCommunityGroups(type?: 'interest' | 'university'): CommunityGroup[] {
    return db.getCommunityGroups(type);
  }

  public static toggleJoinGroup(groupId: string, studentId: string): CommunityGroup | null {
    return db.toggleJoinCommunityGroup(groupId, studentId);
  }

  public static searchMentors(university?: string, major?: string, query?: string): Mentor[] {
    let mentors = db.getMentors();
    if (university && university !== 'all') {
      mentors = mentors.filter(m => m.university === university);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      mentors = mentors.filter(
        m => m.name.toLowerCase().includes(q) ||
             m.degree.toLowerCase().includes(q) ||
             m.bio.toLowerCase().includes(q) ||
             m.topics.some(t => t.toLowerCase().includes(q))
      );
    }
    return mentors;
  }
}

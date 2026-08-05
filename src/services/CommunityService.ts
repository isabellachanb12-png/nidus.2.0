import { db } from '../db/storage';
import { ForumPost, Mentor } from '../models/Community';

export class CommunityService {
  public static getForumPosts(category?: string, query?: string): ForumPost[] {
    let posts = db.getForumPosts();
    if (category && category !== 'all') {
      posts = posts.filter(p => p.category === category);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      posts = posts.filter(
        p => p.title.toLowerCase().includes(q) ||
             p.content.toLowerCase().includes(q) ||
             p.authorName.toLowerCase().includes(q)
      );
    }
    return posts;
  }

  public static createPost(postData: { authorName: string; authorUniversity: string; category: ForumPost['category']; title: string; content: string }): ForumPost {
    return db.addForumPost(postData);
  }

  public static addComment(postId: string, comment: { authorName: string; authorUniversity: string; content: string }): ForumPost | null {
    return db.addPostComment(postId, comment);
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

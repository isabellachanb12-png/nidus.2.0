export interface ForumComment {
  id: string;
  authorName: string;
  authorUniversity: string;
  content: string;
  createdAt: string;
}

export type ForumCategory = 'general' | 'housing' | 'academics' | 'events' | 'qa' | 'transport';

export interface ForumPost {
  id: string;
  authorName: string;
  authorUniversity: string;
  authorDegree?: string;
  category: ForumCategory;
  title: string;
  content: string;
  likes: number;
  comments: ForumComment[];
  createdAt: string;
}

export interface Mentor {
  id: string;
  name: string;
  university: string;
  degree: string;
  semester: string;
  hometown: string;
  bio: string;
  contactEmail: string;
  contactPhone?: string;
  topics: string[];
  avatar: string;
  rating: number;
}

export interface ForumComment {
  id: string;
  authorName: string;
  authorUniversity: string;
  content: string;
  createdAt: string;
}

export type ForumCategory = 'general' | 'housing' | 'academics' | 'events' | 'qa' | 'transport' | 'sports' | 'gaming' | 'food' | 'photography' | 'entrepreneurship' | 'university';

export interface ForumPost {
  id: string;
  authorName: string;
  authorUniversity: string;
  authorDegree?: string;
  category: ForumCategory;
  communityId?: string;
  title: string;
  content: string;
  likes: number;
  comments: ForumComment[];
  createdAt: string;
  tags?: string[];
}

export type CommunityType = 'interest' | 'university';

export interface CommunityGroup {
  id: string;
  name: string;
  type: CommunityType;
  description: string;
  category: string;
  iconName: string;
  bannerGradient: string;
  memberCount: number;
  members: string[];
  tags: string[];
  universityCode?: string;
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

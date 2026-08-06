export type GuideCategory = 'transport' | 'costs' | 'food' | 'tips' | 'settling' | 'lifestyle';

export interface GuideItem {
  id: string;
  title: string;
  category: GuideCategory;
  summary: string;
  readTimeMinutes?: number;
  content: string;
  highlights: string[];
  readTime: string;
  iconName: string;
}

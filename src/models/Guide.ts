export type GuideCategory = 'transport' | 'costs' | 'food' | 'tips' | 'settling';

export interface GuideItem {
  id: string;
  title: string;
  category: GuideCategory;
  summary: string;
  content: string;
  highlights: string[];
  readTime: string;
  iconName: string;
}

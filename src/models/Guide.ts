
export type GuideCategory = 
  | 'academic'
  | 'campus'
  | 'housing'
  | 'lifestyle'
  | 'transport'
  | 'costs'
  | 'food'
  | 'tips'
  | 'settling';

export interface GuideItem {
  id: string;
  title: string;
  category: GuideCategory;
  summary: string;
  readTimeMinutes?: number;
  content: string;
  highlights?: string[];
  readTime?: string;
  iconName?: string;
}


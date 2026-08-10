
export type GuideCategory = 
  | 'academic'
  | 'campus'
  | 'housing'
  | 'lifestyle'
  | 'transport';

export interface GuideItem {
  id: string;
  title: string;
  category: GuideCategory;
  summary: string;
  readTimeMinutes?: number;
  content: string;
}

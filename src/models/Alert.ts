export type AlertCategory = 'university' | 'safety' | 'transport' | 'news';
export type AlertLevel = 'info' | 'warning' | 'urgent';

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  category: AlertCategory;
  level: AlertLevel;
  date: string;
  source: string;
  badgeText?: string;
}

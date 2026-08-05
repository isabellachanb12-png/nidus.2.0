export type NotificationCategory = 'safety' | 'community' | 'activity' | 'system';

export interface AppNotification {
  id: string;
  title: string;
  content: string;
  category: NotificationCategory;
  timestamp: string;
  read: boolean;
  link?: string;
  badgeText?: string;
}

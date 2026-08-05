import { db } from '../db/storage';
import { AppNotification } from '../models/Notification';

export class NotificationsService {
  public static getNotifications(): AppNotification[] {
    return db.getNotifications();
  }

  public static markAsRead(id: string): void {
    db.markNotificationRead(id);
  }
}

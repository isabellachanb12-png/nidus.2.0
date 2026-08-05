import { db } from '../db/storage';
import { AlertItem, AlertCategory } from '../models/Alert';

export class AlertsService {
  public static getAlerts(category?: AlertCategory | 'all'): AlertItem[] {
    const alerts = db.getAlerts();
    if (!category || category === 'all') return alerts;
    return alerts.filter(a => a.category === category);
  }
}

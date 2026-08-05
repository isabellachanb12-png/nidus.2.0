import { AlertsService } from '../services/AlertsService';
import { AlertCategory } from '../models/Alert';

export class AlertsController {
  public static handleGetAlerts(category?: string) {
    const alerts = AlertsService.getAlerts(category as AlertCategory);
    return { success: true, alerts };
  }
}

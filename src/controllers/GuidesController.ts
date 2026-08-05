import { GuidesService } from '../services/GuidesService';
import { GuideCategory } from '../models/Guide';

export class GuidesController {
  public static handleGetGuides(category?: string) {
    const guides = GuidesService.getGuides(category as GuideCategory);
    return { success: true, guides };
  }
}

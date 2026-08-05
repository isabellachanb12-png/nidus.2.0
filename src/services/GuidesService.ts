import { db } from '../db/storage';
import { GuideItem, GuideCategory } from '../models/Guide';

export class GuidesService {
  public static getGuides(category?: GuideCategory | 'all'): GuideItem[] {
    const guides = db.getGuides();
    if (!category || category === 'all') return guides;
    return guides.filter(g => g.category === category);
  }
}

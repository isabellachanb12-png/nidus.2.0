import { db } from '../db/storage';
import { Place } from '../models/Place';

export class PlacesService {
  public static getPlaces(category?: string, query?: string): Place[] {
    let places = db.getPlaces(category);
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      places = places.filter(
        p => p.name.toLowerCase().includes(q) ||
             p.description.toLowerCase().includes(q) ||
             p.address.toLowerCase().includes(q) ||
             p.features?.some(f => f.toLowerCase().includes(q))
      );
    }
    return places;
  }

  public static addReview(placeId: string, userName: string, rating: number, comment: string): Place | null {
    return db.addPlaceReview(placeId, { userName, rating, comment });
  }
}

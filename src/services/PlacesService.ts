import { db } from '../db/storage';
import { Place, PlaceInterest, BudgetLevel, SecurityLevel } from '../models/Place';

export interface PlaceFilterOptions {
  category?: string;
  interest?: PlaceInterest;
  budget?: BudgetLevel;
  securityLevel?: SecurityLevel;
  hasDiscount?: boolean;
  query?: string;
}

export class PlacesService {
  public static getPlaces(options?: PlaceFilterOptions): Place[] {
    let places = db.getPlaces(options);

    if (options?.query && options.query.trim()) {
      const q = options.query.toLowerCase().trim();
      places = places.filter(
        p => p.name.toLowerCase().includes(q) ||
             p.description.toLowerCase().includes(q) ||
             p.address.toLowerCase().includes(q) ||
             p.features?.some(f => f.toLowerCase().includes(q))
      );
    }
    return places;
  }

  public static getRandomPlace(options?: { interest?: PlaceInterest; budget?: BudgetLevel; securityLevel?: SecurityLevel }): Place | null {
    return db.getRandomPlace(options);
  }

  public static addReview(placeId: string, userName: string, rating: number, comment: string): Place | null {
    return db.addPlaceReview(placeId, { userName, rating, comment });
  }
}

import { PlacesService, PlaceFilterOptions } from '../services/PlacesService';
import { PlaceInterest, BudgetLevel, SecurityLevel } from '../models/Place';

export class PlacesController {
  public static handleGetPlaces(options?: PlaceFilterOptions) {
    const places = PlacesService.getPlaces(options);
    return {
      success: true,
      places,
      total: places.length
    };
  }

  public static handleGetRandomPlace(options?: { interest?: PlaceInterest; budget?: BudgetLevel; securityLevel?: SecurityLevel }) {
    const place = PlacesService.getRandomPlace(options);
    return {
      success: !!place,
      place
    };
  }

  public static handleAddReview(placeId: string, userName: string, rating: number, comment: string) {
    if (!userName || !rating || !comment) {
      return { success: false, error: 'Todos los campos son obligatorios' };
    }
    const updatedPlace = PlacesService.addReview(placeId, userName, Number(rating), comment);
    return {
      success: !!updatedPlace,
      place: updatedPlace
    };
  }
}

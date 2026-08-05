import { PlacesService } from '../services/PlacesService';

export class PlacesController {
  public static handleGetPlaces(category?: string, query?: string) {
    const places = PlacesService.getPlaces(category, query);
    return {
      success: true,
      places,
      total: places.length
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

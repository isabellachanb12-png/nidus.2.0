export type PlaceCategory = 'tourist' | 'restaurant' | 'cafe' | 'museum' | 'park' | 'mall' | 'event';

export interface PlaceReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  description: string;
  address: string;
  openingHours: string;
  lat: number;
  lng: number;
  rating: number;
  reviewsCount: number;
  image: string;
  studentDiscount?: {
    available: boolean;
    details: string;
  };
  features?: string[];
  reviews?: PlaceReview[];
}

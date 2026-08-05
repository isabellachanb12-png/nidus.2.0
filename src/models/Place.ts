export type PlaceCategory = 'tourist' | 'restaurant' | 'cafe' | 'museum' | 'park' | 'mall' | 'event';
export type BudgetLevel = 'low' | 'medium' | 'high';
export type SecurityLevel = 'high' | 'medium';
export type PlaceInterest = 'food' | 'nightlife' | 'culture' | 'sports' | 'study' | 'nature' | 'shopping';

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
  interest?: PlaceInterest;
  budget?: BudgetLevel;
  securityLevel?: SecurityLevel;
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

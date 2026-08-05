export type ActivityCategory = 'deportes' | 'estudio' | 'cultural' | 'social' | 'fiesta' | 'ecologia' | 'otro';

export interface StudentActivity {
  id: string;
  title: string;
  description: string;
  category: ActivityCategory;
  organizerId: string;
  organizerName: string;
  organizerUniversity: string;
  organizerAvatar?: string;
  date: string;
  time: string;
  location: string;
  maxSpots: number;
  joinedStudentIds: string[];
  status: 'open' | 'full' | 'completed';
  createdAt: string;
}

export interface CreateActivityInput {
  title: string;
  description: string;
  category: ActivityCategory;
  date: string;
  time: string;
  location: string;
  maxSpots: number;
}

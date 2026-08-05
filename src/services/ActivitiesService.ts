import { db } from '../db/storage';
import { StudentActivity, CreateActivityInput } from '../models/Activity';
import { Student } from '../models/Student';

export class ActivitiesService {
  public static getActivities(category?: string): StudentActivity[] {
    return db.getActivities(category);
  }

  public static createActivity(input: CreateActivityInput, student: Student): StudentActivity {
    return db.createActivity(input, student);
  }

  public static toggleJoinActivity(activityId: string, studentId: string): StudentActivity | null {
    return db.toggleJoinActivity(activityId, studentId);
  }
}

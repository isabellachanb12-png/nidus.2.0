import { db } from '../db/storage';
import { Student, StudentRegistrationInput } from '../models/Student';
import { validateRegistrationInput } from '../utils/validators';

export class StudentService {
  public static registerStudent(input: StudentRegistrationInput): { success: boolean; student?: Student; errors?: Record<string, string> } {
    const validation = validateRegistrationInput(input);
    if (!validation.isValid) {
      return { success: false, errors: validation.errors };
    }

    const student = db.addStudent({
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      age: Number(input.age),
      phone: input.phone.trim(),
      university: input.university.trim(),
      degree: input.degree.trim(),
      email: input.email.trim().toLowerCase(),
    });

    return { success: true, student };
  }

  public static getCurrentStudent(): Student | null {
    return db.getLatestStudent();
  }

  public static getAllStudents(): Student[] {
    return db.getStudents();
  }
}

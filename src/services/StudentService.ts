import { db } from '../db/storage';
import { Student, StudentRegistrationInput } from '../models/Student';
import { validateRegistrationInput } from '../utils/validators';

export class StudentService {
  public static registerStudent(input: StudentRegistrationInput): { success: boolean; student?: Student; errors?: Record<string, string> } {
    const validation = validateRegistrationInput(input);
    if (!validation.isValid) return { success: false, errors: validation.errors };
    if (db.emailExists(input.email)) return { success: false, errors: { email: 'Ya existe una cuenta con este correo.' } };
    const student = db.registerStudent(input);
    return { success: true, student };
  }

  public static login(email: string, password: string): Student | null {
    return db.validateCredentials(email, password);
  }

  public static getCurrentStudent(): Student | null {
    return db.getLatestStudent();
  }

  public static updateStudent(id: string, updates: Partial<Student>): Student | null {
    return db.updateStudentProfile(id, updates);
  }
}

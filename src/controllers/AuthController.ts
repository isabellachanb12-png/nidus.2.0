import { StudentService } from '../services/StudentService';
import { StudentRegistrationInput } from '../models/Student';

export class AuthController {
  public static handleRegister(input: StudentRegistrationInput) {
    return StudentService.registerStudent(input);
  }

  public static handleGetCurrentUser() {
    const student = StudentService.getCurrentStudent();
    return {
      success: !!student,
      student,
    };
  }
}

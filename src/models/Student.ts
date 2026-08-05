export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  dateOfBirth: string;
  cityOfOrigin: string;
  university: string;
  degree: string;
  email: string;
  interests: string[];
  preferences: string[];
  createdAt: string;
}

export interface StudentRegistrationInput {
  firstName: string;
  lastName: string;
  age: number | string;
  dateOfBirth: string;
  cityOfOrigin: string;
  university: string;
  degree: string;
  email: string;
  password: string;
  interests: string[];
  preferences: string[];
}

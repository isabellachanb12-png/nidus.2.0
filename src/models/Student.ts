export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  phone: string;
  university: string;
  degree: string;
  email: string;
  createdAt: string;
}

export interface StudentRegistrationInput {
  firstName: string;
  lastName: string;
  age: number | string;
  phone: string;
  university: string;
  degree: string;
  email: string;
}

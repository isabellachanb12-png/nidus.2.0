import { StudentRegistrationInput } from '../models/Student';

export interface ValidationResult { isValid: boolean; errors: Record<string, string>; }

export function validateStep1(data: Pick<StudentRegistrationInput, 'firstName' | 'lastName' | 'age' | 'dateOfBirth' | 'cityOfOrigin'>): ValidationResult {
  const errors: Record<string, string> = {};
  if (!data.firstName.trim() || data.firstName.trim().length < 2) errors.firstName = 'Ingresa un nombre de al menos 2 caracteres.';
  if (!data.lastName.trim() || data.lastName.trim().length < 2) errors.lastName = 'Ingresa un apellido de al menos 2 caracteres.';
  const age = Number(data.age);
  if (!Number.isInteger(age) || age < 15 || age > 99) errors.age = 'Ingresa una edad válida (15 a 99 años).';
  if (!data.dateOfBirth) errors.dateOfBirth = 'La fecha de nacimiento es obligatoria.';
  if (!data.cityOfOrigin.trim()) errors.cityOfOrigin = 'La ciudad de origen es obligatoria.';
  return { isValid: Object.keys(errors).length === 0, errors };
}

export function validateStep2(data: Pick<StudentRegistrationInput, 'university' | 'degree' | 'email' | 'password'>): ValidationResult {
  const errors: Record<string, string> = {};
  if (!data.university.trim()) errors.university = 'Selecciona tu universidad.';
  if (!data.degree.trim()) errors.degree = 'Selecciona tu carrera.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Ingresa un correo válido.';
  if (data.password.length < 8) errors.password = 'La contraseña debe tener al menos 8 caracteres.';
  return { isValid: Object.keys(errors).length === 0, errors };
}

export function validateRegistrationInput(input: StudentRegistrationInput): ValidationResult {
  const one = validateStep1(input);
  const two = validateStep2(input);
  const errors = { ...one.errors, ...two.errors };
  if (!input.interests?.length) errors.interests = 'Elige al menos un interés.';
  return { isValid: Object.keys(errors).length === 0, errors };
}

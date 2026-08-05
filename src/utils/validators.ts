import { StudentRegistrationInput } from '../models/Student';

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateStep1(data: { firstName: string; lastName: string; age: number | string; phone: string }): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.firstName || !data.firstName.trim()) {
    errors.firstName = 'El nombre es obligatorio.';
  } else if (data.firstName.trim().length < 2) {
    errors.firstName = 'El nombre debe tener al menos 2 caracteres.';
  }

  if (!data.lastName || !data.lastName.trim()) {
    errors.lastName = 'El apellido es obligatorio.';
  } else if (data.lastName.trim().length < 2) {
    errors.lastName = 'El apellido debe tener al menos 2 caracteres.';
  }

  const ageNum = Number(data.age);
  if (!data.age && data.age !== 0) {
    errors.age = 'La edad es obligatoria.';
  } else if (isNaN(ageNum) || !Number.isInteger(ageNum)) {
    errors.age = 'La edad debe ser un número entero válido.';
  } else if (ageNum < 15 || ageNum > 99) {
    errors.age = 'Ingresa una edad válida para un estudiante (15 - 99 años).';
  }

  const cleanPhone = String(data.phone).replace(/\D/g, '');
  if (!data.phone || !data.phone.trim()) {
    errors.phone = 'El número de teléfono es obligatorio.';
  } else if (cleanPhone.length !== 10) {
    errors.phone = 'Ingresa un teléfono válido a 10 dígitos (ej. 9991234567).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function validateStep2(data: { university: string; degree: string; email: string }): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.university || !data.university.trim()) {
    errors.university = 'Selecciona o ingresa tu universidad.';
  }

  if (!data.degree || !data.degree.trim()) {
    errors.degree = 'Selecciona o ingresa tu carrera o programa académico.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !data.email.trim()) {
    errors.email = 'El correo electrónico es obligatorio.';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Ingresa un correo electrónico con formato válido (ej. usuario@universidad.edu.mx).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function validateRegistrationInput(input: StudentRegistrationInput): ValidationResult {
  const step1Result = validateStep1({
    firstName: input.firstName,
    lastName: input.lastName,
    age: input.age,
    phone: input.phone
  });

  const step2Result = validateStep2({
    university: input.university,
    degree: input.degree,
    email: input.email
  });

  const combinedErrors = { ...step1Result.errors, ...step2Result.errors };

  return {
    isValid: Object.keys(combinedErrors).length === 0,
    errors: combinedErrors
  };
}

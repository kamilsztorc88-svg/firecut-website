export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[\s-]/g, "");
  return /^\+?\d{7,15}$/.test(digits);
}

export interface ContactFieldsInput {
  fullName: string;
  phone: string;
  email: string;
  location: string;
}

export function validateContactStep(input: ContactFieldsInput): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim()) {
    errors.fullName = "Podaj imię i nazwisko.";
  }
  if (!input.location.trim()) {
    errors.location = "Podaj miejscowość realizacji.";
  }
  const hasPhone = input.phone.trim().length > 0;
  const hasEmail = input.email.trim().length > 0;
  if (!hasPhone && !hasEmail) {
    errors.contactMethod = "Podaj telefon lub adres e-mail.";
  }
  if (hasPhone && !isValidPhone(input.phone)) {
    errors.phone = "Podaj poprawny numer telefonu.";
  }
  if (hasEmail && !isValidEmail(input.email)) {
    errors.email = "Podaj poprawny adres e-mail.";
  }

  return errors;
}

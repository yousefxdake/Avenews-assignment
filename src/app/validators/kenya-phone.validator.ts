import { AbstractControl, ValidationErrors } from '@angular/forms';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

export function kenyaPhoneValidator(
  control: AbstractControl
): ValidationErrors | null {
  if (!control.value) return null;

  const value = control.value.replace(/\D/g, '');

  if (value.length !== 9) {
    return { invalidKenyaPhone: true };
  }

  const phoneNumber = parsePhoneNumberFromString(`+254${value}`, 'KE');

  if (!phoneNumber || !phoneNumber.isValid()) {
    return { invalidKenyaPhone: true };
  }

  return null;
}

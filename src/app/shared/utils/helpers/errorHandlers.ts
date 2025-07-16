import { FormGroup, ValidationErrors } from '@angular/forms';
import { errorMessages } from '@shared/constants/errors';

const PASSWORD_FIELDS = ['password', 'newPassword', 'confirmPassword', 'currentPassword'];

function getPasswordError(field: string, form: FormGroup): string | undefined {
  if (field === 'confirmPassword' && form.errors?.['passwordsMismatch']) {
    return errorMessages.passwordMismatch;
  }
  return errorMessages.password;
}

function getFieldSpecificError(field: string, errors: ValidationErrors): string | undefined {
  if (field === 'professionalBio' && errors['minlength']) return errorMessages.minLength(10);
  if (field === 'email' && errors['invalidEmail']) return errorMessages.email;
  if (field === 'phoneNumber' && errors['pattern']) return errorMessages.patternPhone;
  return undefined;
}

function getCommonError(errors: ValidationErrors): string | undefined {
  if (errors['required']) return errorMessages.required;
  if (errors['minlength']) return errorMessages.minLength(3);
  if (errors['pattern']) return errorMessages.patternNumerics;
  return undefined;
}

export function checkFieldErrors(form: FormGroup, field: string): string | undefined {
  const element = form.get(field);
  if (!element?.touched) return;

  const errors = element.errors;
  if (!errors) return;

  if (PASSWORD_FIELDS.includes(field) && errors['strongPassword']) {
    return getPasswordError(field, form);
  }

  const fieldError = getFieldSpecificError(field, errors);
  if (fieldError) return fieldError;

  return getCommonError(errors);
}

import { FormGroup, ValidationErrors } from '@angular/forms';
import { errorMessages } from '@shared/constants/errors';

const PASSWORD_FIELDS = ['password', 'newPassword', 'confirmPassword', 'currentPassword'];

function getPasswordError(
  field: string,
  form: FormGroup,
  errors: ValidationErrors,
): string | undefined {
  if (field === 'confirmPassword' && form.hasError('passwordsMismatch')) {
    return errorMessages.passwordMismatch;
  }
  if (errors['strongPassword']) {
    return errorMessages.password;
  }
  return undefined;
}

function getFieldSpecificError(field: string, errors: ValidationErrors): string | undefined {
  if (field === 'professionalBio' && errors['minlength']) return errorMessages.minLength(10);
  if (field === 'description' && errors['minlength']) return errorMessages.minLength(10);
  if (field === 'email' && errors['invalidEmail']) return errorMessages.email;
  if (field === 'phoneNumber' && (errors['pattern'] || errors['minlength']))
    return errorMessages.patternPhone;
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

  if (field === 'confirmPassword' && form.hasError('passwordsMismatch')) {
    return errorMessages.passwordMismatch;
  }

  if (!errors) return;

  if (PASSWORD_FIELDS.includes(field)) {
    const passwordError = getPasswordError(field, form, errors);
    if (passwordError) return passwordError;
  }

  const fieldError = getFieldSpecificError(field, errors);
  if (fieldError) return fieldError;

  return getCommonError(errors);
}

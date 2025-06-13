import { FormGroup } from '@angular/forms';
import { errorMessages } from '@libs/constants/errors';

export function checkFieldErrors(form: FormGroup, field: string): string | undefined {
  const element = form.get(field);
  const passwordFields = ['password', 'newPassword', 'confirmPassword', 'currentPassword'];

  if (
    passwordFields.includes(field) &&
    field === 'confirmPassword' &&
    form.errors?.['passwordsMismatch'] &&
    element?.touched
  )
    return errorMessages.passwordMismatch;

  if (element?.invalid && element?.touched) {
    if (element.errors?.['required']) return errorMessages.required;
    else if (passwordFields.includes(field) && element.errors?.['strongPassword'])
      return errorMessages.password;
    else if (field === 'email' && element.errors?.['invalidEmail']) return errorMessages.email;
    else return;
  } else return;
}

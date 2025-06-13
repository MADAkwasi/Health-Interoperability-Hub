import { FormGroup } from '@angular/forms';
import { errorMessages } from '@libs/constants/errors';

export function checkFieldErrors(form: FormGroup, field: string): string | undefined {
  if (form.get(field)?.invalid && form.get(field)?.touched) {
    if (form.get(field)?.errors?.['required']) return errorMessages.required;
    else if (field === 'password' && form.get(field)?.errors?.['strongPassword'])
      return errorMessages.password;
    else if (field === 'email' && form.get(field)?.errors?.['invalidEmail'])
      return errorMessages.email;
    else return;
  } else return;
}

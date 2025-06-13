import { FormGroup, FormControl, Validators } from '@angular/forms';
import { customEmailValidator, customPasswordValidator } from '../validators/validators';
import { checkFieldErrors } from './errorHanlers';
import { errorMessages } from '@libs/constants/errors';

describe('checkFieldErrors', () => {
  let form: FormGroup;

  beforeEach(() => {
    form = new FormGroup({
      username: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, customEmailValidator]),
      password: new FormControl('', [Validators.required, customPasswordValidator()]),
    });
  });

  it('should return undefined for untouched fields', () => {
    expect(checkFieldErrors(form, 'username')).toBeUndefined();
  });

  it('should return required error for touched empty required field', () => {
    form.get('username')?.markAsTouched();
    expect(checkFieldErrors(form, 'username')).toBe(errorMessages.required);
  });

  it('should return password error for invalid password', () => {
    form.get('password')?.setValue('weak');
    form.get('password')?.markAsTouched();
    expect(checkFieldErrors(form, 'password')).toBe(errorMessages.password);
  });

  it('should return email error for invalid email', () => {
    form.get('email')?.setValue('invalid');
    form.get('email')?.markAsTouched();
    expect(checkFieldErrors(form, 'email')).toBe(errorMessages.email);
  });

  it('should return undefined for valid touched field', () => {
    form.get('username')?.setValue('valid');
    form.get('username')?.markAsTouched();
    expect(checkFieldErrors(form, 'username')).toBeUndefined();
  });

  it('should return undefined for non-existent field', () => {
    expect(checkFieldErrors(form, 'nonexistent')).toBeUndefined();
  });
});

import { FormControl, FormGroup } from '@angular/forms';
import { passwordsMatchValidator, customEmailValidator } from './validators';

describe('customEmailValidator', () => {
  it('should return null for valid email', () => {
    const control = new FormControl('test@example.com');
    const result = customEmailValidator(control);
    expect(result).toBeNull();
  });

  it('should return error for invalid email', () => {
    const control = new FormControl('invalid-email');
    const result = customEmailValidator(control);
    expect(result).toEqual({ invalidEmail: true });
  });

  it('should return null if value is empty', () => {
    const control = new FormControl('');
    const result = customEmailValidator(control);
    expect(result).toBeNull();
  });
});

describe('passwordsMatchValidator', () => {
  it('should return null when passwords match', () => {
    const group = new FormGroup({
      newPassword: new FormControl('abc123'),
      confirmPassword: new FormControl('abc123'),
    });

    const result = passwordsMatchValidator(group);
    expect(result).toBeNull();
  });

  it('should return error when passwords do not match', () => {
    const group = new FormGroup({
      newPassword: new FormControl('abc123'),
      confirmPassword: new FormControl('def456'),
    });

    const result = passwordsMatchValidator(group);
    expect(result).toEqual({ passwordsMismatch: true });
  });

  it('should return error if one of the passwords is missing', () => {
    const group = new FormGroup({
      newPassword: new FormControl('abc123'),
      confirmPassword: new FormControl(''),
    });

    const result = passwordsMatchValidator(group);
    expect(result).toEqual({ passwordsMismatch: true });
  });
});

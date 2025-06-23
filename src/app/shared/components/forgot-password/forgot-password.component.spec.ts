import { render, screen } from '@testing-library/angular';
import { ForgotPasswordComponent } from './forgot-password.component';
import { InputComponent } from '../input/input.component';
import { ButtonComponent } from '../button/button.component';
import { LucideAngularModule } from 'lucide-angular';
import { FormBuilder } from '@angular/forms';
import { ToastService } from '@core/services/toast/toast.service';
import { ChangeDetectionStrategy } from '@angular/core';
import { toastNotifications } from '@shared/constants/toast';
import { provideHttpClient } from '@angular/common/http';
import { AuthService } from '@core/services/auth/auth.service';
import { of } from 'rxjs';

describe('ForgotPasswordComponent', () => {
  const setup = async () => {
    const mockToastService = {
      show: jest.fn(),
    };

    const mockAuthService = {
      sendVerificationCode: jest.fn().mockReturnValue(of({})),
    };

    return await render(ForgotPasswordComponent, {
      imports: [InputComponent, ButtonComponent, LucideAngularModule],
      providers: [
        FormBuilder,
        { provide: ToastService, useValue: mockToastService },
        { provide: AuthService, useValue: mockAuthService },
        provideHttpClient(),
      ],
      componentProperties: {
        changeDetection: ChangeDetectionStrategy.OnPush,
      },
    });
  };

  it('should create', async () => {
    const { fixture } = await setup();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should initialize with step 1', async () => {
    const { fixture } = await setup();
    expect(fixture.componentInstance['step']()).toBe(1);
  });

  it('should have password visibility initially hidden', async () => {
    const { fixture } = await setup();
    expect(fixture.componentInstance['isFirstPasswordVisible']()).toBe(false);
    expect(fixture.componentInstance['isSecondPasswordVisible']()).toBe(false);
  });

  describe('Step 1: Email Input', () => {
    it('should show email field in step 1', async () => {
      await setup();
      expect(screen.getByTestId('email-field')).toBeInTheDocument();
    });

    it('should not advance to step 2 if email is invalid', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['advanceStep']();
      expect(component['step']()).toBe(1);

      component['resetForm'].controls.email.setValue('invalid-email');
      component['advanceStep']();
      expect(component['step']()).toBe(1);
    });

    it('should advance to step 2 when email is valid', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['resetForm'].controls.email.setValue('valid@example.com');
      component['advanceStep']();
      fixture.detectChanges();

      expect(component['step']()).toBe(2);
    });
  });

  describe('Step 2: Verification Code', () => {
    it('should show verification code field in step 2', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['resetForm'].controls.email.setValue('valid@example.com');
      component['advanceStep']();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(screen.getByTestId('verification-code-field')).toBeInTheDocument();
      expect(component['step']()).toBe(2);
    });

    it('should show success toast when advancing from step 2', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;
      const toastService = fixture.debugElement.injector.get(ToastService);

      component['resetForm'].controls.email.setValue('valid@example.com');
      component['advanceStep']();
      await fixture.whenStable();

      component['resetForm'].controls.verificationCode.setValue('123456');
      component['advanceStep']();

      expect(toastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.verify,
        toastNotifications.status.success,
        toastNotifications.messages.emailSent,
      );
    });

    it('should not advance to step 3 if verification code is invalid', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['resetForm'].controls.email.setValue('valid@example.com');
      component['advanceStep']();
      await fixture.whenStable();

      component['advanceStep']();
      expect(component['step']()).toBe(2);
    });
  });

  describe('Step 3: Password Reset', () => {
    it('should show password fields in step 3', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['resetForm'].controls.email.setValue('valid@example.com');
      component['advanceStep']();
      await fixture.whenStable();

      component['resetForm'].controls.verificationCode.setValue('123456');
      component['advanceStep']();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(screen.getByTestId('password-field')).toBeInTheDocument();
      expect(screen.getByTestId('confirm-password-field')).toBeInTheDocument();
      expect(component['step']()).toBe(3);
    });

    it('should toggle password visibility', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['togglePasswordVisibility']('first');
      expect(component['isFirstPasswordVisible']()).toBe(true);
      component['togglePasswordVisibility']('second');
      expect(component['isSecondPasswordVisible']()).toBe(true);

      component['togglePasswordVisibility']('first');
      expect(component['isFirstPasswordVisible']()).toBe(false);
      component['togglePasswordVisibility']('second');
      expect(component['isSecondPasswordVisible']()).toBe(false);
    });

    it('should not complete reset if passwords are invalid', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['resetForm'].controls.email.setValue('valid@example.com');
      component['advanceStep']();
      await fixture.whenStable();

      component['resetForm'].controls.verificationCode.setValue('123456');
      component['advanceStep']();
      await fixture.whenStable();

      component['resetForm'].controls.newPassword.setValue('password1');
      component['resetForm'].controls.confirmPassword.setValue('password2');

      expect(component['resetForm'].invalid).toBe(true);
      expect(component['resetForm'].hasError('passwordsMismatch')).toBe(true);

      component['advanceStep']();

      expect(component['step']()).toBe(3);
    });

    it('should complete reset with valid passwords', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['resetForm'].controls.email.setValue('valid@example.com');
      component['advanceStep']();
      await fixture.whenStable();

      component['resetForm'].controls.verificationCode.setValue('123456');
      component['advanceStep']();
      await fixture.whenStable();

      component['resetForm'].controls.newPassword.setValue('exactly12!!!!');
      component['resetForm'].controls.confirmPassword.setValue('exactly12!!!!');
      component['advanceStep']();

      expect(component['step']()).toBe(4);
    });
  });

  describe('Form Validation', () => {
    it('should detect invalid current step', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      expect(component['isCurrentStepInvalid']()).toBe(true);

      component['resetForm'].controls.email.setValue('valid@example.com');
      expect(component['isCurrentStepInvalid']()).toBe(false);

      component['advanceStep']();
      await fixture.whenStable();

      expect(component['isCurrentStepInvalid']()).toBe(true);

      component['resetForm'].controls.verificationCode.setValue('123456');
      expect(component['isCurrentStepInvalid']()).toBe(false);

      component['advanceStep']();
      await fixture.whenStable();

      expect(component['isCurrentStepInvalid']()).toBe(true);

      component['resetForm'].controls.newPassword.setValue('exactly12!!!!');
      component['resetForm'].controls.confirmPassword.setValue('exactly12!!!!');
      expect(component['isCurrentStepInvalid']()).toBe(false);
    });
  });

  describe('Reset Functionality', () => {
    it('should reset form and step', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['resetForm'].controls.email.setValue('valid@example.com');
      component['advanceStep']();
      await fixture.whenStable();

      component['reset']();

      expect(component['step']()).toBe(0);
      expect(component['resetForm'].pristine).toBe(true);
    });
  });

  describe('Button Labels', () => {
    it('should return correct button label for each step', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      expect(component['getStepButtonLabel']()).toBe('Continue');

      component['step'].set(2);
      expect(component['getStepButtonLabel']()).toBe('Verify Code');

      component['step'].set(3);
      expect(component['getStepButtonLabel']()).toBe('Reset Password');

      component['step'].set(4);
      expect(component['getStepButtonLabel']()).toBe('Proceed to Login');
    });
  });
});

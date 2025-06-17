import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { InputComponent } from '../input/input.component';
import { ButtonComponent } from '../button/button.component';
import { Eye, EyeClosed, LucideAngularModule, Mail } from 'lucide-angular';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '@core/services/toast/toast.service';
import {
  customEmailValidator,
  customPasswordValidator,
  passwordsMatchValidator,
} from '@shared/utils/validators/validators';
import { toastNotifications } from '@shared/constants/toast';
import { ToastType } from '@shared/models/toast';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [InputComponent, ButtonComponent, LucideAngularModule, ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ForgotPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(ToastService);
  protected readonly checkFieldErrors = checkFieldErrors;

  protected readonly icons = { Mail, Eye, EyeClosed };
  protected readonly step = signal(1);
  protected readonly isFirstPasswordVisible = signal(false);
  protected readonly isSecondPasswordVisible = signal(false);

  protected readonly resetForm = this.fb.group(
    {
      email: this.fb.control('', [Validators.required, customEmailValidator]),
      verificationCode: this.fb.control('', [Validators.required]),
      newPassword: this.fb.control('', [Validators.required, customPasswordValidator()]),
      confirmPassword: this.fb.control('', [Validators.required, customPasswordValidator()]),
    },
    { validators: passwordsMatchValidator },
  );

  protected togglePasswordVisibility(position: string): void {
    if (position === 'first') this.isFirstPasswordVisible.update((prev) => !prev);
    else this.isSecondPasswordVisible.update((prev) => !prev);
  }

  protected advanceStep(): void {
    const { status, messages, operations } = toastNotifications;

    if (this.isCurrentStepInvalid()) {
      return;
    }

    if (this.step() === 2) {
      this.toast.show(operations.verify, status.success as ToastType, messages.emailSent);
    }
    this.step.update((prev) => prev + 1);
  }

  protected isCurrentStepInvalid(): boolean {
    const controls = this.resetForm.controls;
    const step = this.step();

    switch (step) {
      case 1:
        return controls.email.invalid;
      case 2:
        return controls.verificationCode.invalid;
      case 3:
        return (
          controls.newPassword.invalid ||
          controls.confirmPassword.invalid ||
          this.resetForm.hasError('passwordsMismatch')
        );
      default:
        return false;
    }
  }

  protected reset(): void {
    this.resetForm.reset();
    this.step.set(0);
  }

  protected getStepButtonLabel(): string {
    switch (this.step()) {
      case 1:
        return 'Continue';
      case 2:
        return 'Verify Code';
      case 3:
        return 'Reset Password';
      default:
        return 'Proceed to Login';
    }
  }
}

import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal } from '@angular/core';
import { Eye, EyeClosed, Lock, LucideAngularModule } from 'lucide-angular';
import { SettingsHeadingComponent } from '../settings-heading/settings-heading.component';
import { InputComponent } from '../input/input.component';
import { ButtonComponent } from '../button/button.component';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  passwordsMatchValidator,
  mfaValidator,
  customPasswordValidator,
} from '@shared/utils/validators/validators';
import { SlideToggleComponent } from '../slide-toggle/slide-toggle.component';
import { mfaMethods } from '@shared/constants/mfa';
import { UserRole } from '@shared/models/userRoles';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

@Component({
  selector: 'app-security-settings',
  standalone: true,
  imports: [
    LucideAngularModule,
    SettingsHeadingComponent,
    InputComponent,
    ButtonComponent,
    ReactiveFormsModule,
    SlideToggleComponent,
  ],
  templateUrl: './security-settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecuritySettingsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  public readonly userRole = input.required<UserRole>();
  protected readonly role = UserRole;
  protected readonly mfaMethods = mfaMethods;
  protected readonly checkFieldErrors = checkFieldErrors;
  protected readonly icons = { Lock, Eye, EyeClosed };
  protected readonly isPasswordVisible = signal([false, false, false]);
  protected readonly isEnabled = signal([false, false, false]);
  protected readonly passwordForm = this.fb.group(
    {
      currentPassword: new FormControl('', [Validators.required, customPasswordValidator()]),
      newPassword: new FormControl('', [Validators.required, customPasswordValidator()]),
      confirmPassword: new FormControl('', [Validators.required, customPasswordValidator()]),
    },
    { validators: passwordsMatchValidator },
  );
  protected mfaForm = this.fb.group(
    {
      enableMFA: new FormControl(false, [Validators.requiredTrue]),
      smsAuth: new FormControl({ value: false, disabled: true }),
      emailAuth: new FormControl({ value: false, disabled: true }),
    },
    {
      validators: mfaValidator(),
    },
  );
  protected readonly passwordFormArray = signal(Object.entries(this.passwordForm.controls));
  protected readonly mfaFormArray = signal(Object.entries(this.mfaForm.controls));

  ngOnInit(): void {
    const sms = this.mfaForm.get('smsAuth');
    const email = this.mfaForm.get('emailAuth');

    sms?.valueChanges.subscribe((smsEnabled) => {
      if (this.mfaForm.get('enableMFA')?.value && smsEnabled) {
        email?.setValue(false, { emitEvent: false });
      }
    });

    email?.valueChanges.subscribe((emailEnabled) => {
      if (this.mfaForm.get('enableMFA')?.value && emailEnabled) {
        sms?.setValue(false, { emitEvent: false });
      }
    });

    this.mfaForm.get('enableMFA')?.valueChanges.subscribe((enabled) => {
      if (enabled) {
        sms?.enable({ emitEvent: false });
        email?.enable({ emitEvent: false });
      } else {
        sms?.disable({ emitEvent: false });
        email?.disable({ emitEvent: false });
      }

      this.mfaForm.updateValueAndValidity();
    });
  }

  protected handleMethodSelectLimit(field: string): void {
    this.mfaForm.get(field)?.valueChanges.subscribe((enabled) => {
      const otherField =
        field === 'smsAuth' ? this.mfaForm.get('emailAuth') : this.mfaForm.get('smsAuth');

      if (enabled) otherField?.setValue(false);
      else otherField?.setValue(true);
    });
  }

  protected formatCamelCase(input: string): string {
    return input.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (match) => match.toUpperCase());
  }

  protected handlePasswordVisibility(index: number): void {
    this.isPasswordVisible.update((prev) =>
      prev.map((isVisible, i) => (i === index ? !isVisible : isVisible)),
    );
  }

  protected handleCancel(): void {
    this.mfaForm.reset();
  }

  protected handleToggleMFA(index: number): void {
    this.isEnabled.update((prev) =>
      prev.map((isEnabled, i) => (i === index ? !isEnabled : isEnabled)),
    );
  }
}

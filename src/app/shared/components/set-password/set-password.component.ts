import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  customPasswordValidator,
  passwordsMatchValidator,
} from '@shared/utils/validators/validators';
import { InputComponent } from '../input/input.component';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { ButtonComponent } from '../button/button.component';
import { Eye, EyeClosed, Loader, LucideAngularModule } from 'lucide-angular';
import { AuthComponent } from '../auth/auth.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-set-password',
  standalone: true,
  imports: [
    InputComponent,
    ButtonComponent,
    LucideAngularModule,
    ReactiveFormsModule,
    AuthComponent,
  ],
  templateUrl: './set-password.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  protected readonly checkFieldError = checkFieldErrors;
  protected readonly isFirstPasswordVisible = signal(false);
  protected readonly isSecondPasswordVisible = signal(false);
  protected readonly icons = { Eye, EyeClosed, Loader };
  protected readonly isLoading = signal(false);
  protected readonly passwordForm = this.fb.group(
    {
      password: this.fb.control('', [Validators.required, customPasswordValidator()]),
      confirmPassword: this.fb.control('', [Validators.required, customPasswordValidator()]),
    },
    { validators: passwordsMatchValidator },
  );

  protected togglePasswordVisibility(position: string): void {
    if (position === 'first') this.isFirstPasswordVisible.update((prev) => !prev);
    else this.isSecondPasswordVisible.update((prev) => !prev);
  }

  protected onSubmit(): void {
    if (this.passwordForm.valid) {
      this.router.navigate(['/login']);
    }
  }
}

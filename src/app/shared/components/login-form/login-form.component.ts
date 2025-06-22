import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { customEmailValidator, customPasswordValidator } from '@shared/utils/validators/validators';
import { Eye, EyeClosed, LucideAngularModule, Mail } from 'lucide-angular';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonComponent, InputComponent, LucideAngularModule],
  templateUrl: './login-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginFormComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly icons = { Eye, EyeClosed, Mail };
  protected readonly isPasswordVisible = signal(false);
  protected readonly checkFieldError = checkFieldErrors;
  protected readonly authFormControls = {
    email: new FormControl('', [Validators.required, customEmailValidator]),
    password: new FormControl('', [Validators.required, customPasswordValidator()]),
  };

  protected readonly authForm = this.fb.group(this.authFormControls);

  protected handlePasswordVisibility(): void {
    this.isPasswordVisible.update((prev) => !prev);
  }
}

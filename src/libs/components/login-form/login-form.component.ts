import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '@libs/components/button/button.component';
import { InputComponent } from '@libs/components/input/input.component';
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
  protected readonly authFormControls = {
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  };
  protected readonly authForm = this.fb.group(this.authFormControls);

  protected handlePasswordVisibility(): void {
    this.isPasswordVisible.update((prev) => !prev);
  }
}

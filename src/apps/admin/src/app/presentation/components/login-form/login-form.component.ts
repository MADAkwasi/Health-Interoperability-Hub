import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, Validators, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@libs/components/button/button.component';
import { InputComponent } from '@libs/components/input/input.component';
import { Eye, EyeClosed, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent, LucideAngularModule],
  templateUrl: './login-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginFormComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly icons = { EyeClosed, Eye };
  protected readonly isPasswordVisible = signal(false);
  protected readonly authFormControls = {
    adminID: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  };
  protected readonly authForm = this.fb.group(this.authFormControls);

  protected handlePasswordVisibility(): void {
    this.isPasswordVisible.update((prev) => !prev);
  }

  protected handleSubmit() {
    return;
  }
}

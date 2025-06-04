import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthComponent } from '@libs/components/auth/auth.component';
import { ButtonComponent } from '@libs/components/button/button.component';
import { InputComponent } from '@libs/components/input/input.component';
import { TabsComponent } from '@libs/components/tabs/tabs.component';
import { adminFooterInfo } from '@libs/constants/auth.background';
import { Eye, EyeClosed, LucideAngularModule } from 'lucide-angular';
import { TabComponent } from '@libs/components/tab/tab.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    AuthComponent,
    ButtonComponent,
    InputComponent,
    LucideAngularModule,
    ReactiveFormsModule,
    TabsComponent,
    TabComponent,
  ],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly icons = { EyeClosed, Eye };
  protected readonly footerInfo = signal(adminFooterInfo);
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

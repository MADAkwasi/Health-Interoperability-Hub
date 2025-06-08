import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AuthComponent } from '@libs/components/auth/auth.component';
import { TabsComponent } from '@libs/components/tabs/tabs.component';
import { TabComponent } from '@libs/components/tab/tab.component';
import { providerFooterInfo } from '@libs/constants/auth.background';
import { ForgotPasswordComponent } from '@libs/components/forgot-password/forgot-password.component';
import { LoginFormComponent } from '@libs/components/login-form/login-form.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [AuthComponent, TabsComponent, TabComponent],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  protected readonly footerItem = signal(providerFooterInfo);
  protected readonly forgotPassword = signal(ForgotPasswordComponent);
  protected readonly signInForm = signal(LoginFormComponent);
}

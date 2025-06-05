import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AuthComponent } from '@libs/components/auth/auth.component';
import { patientFooterInfo } from '@libs/constants/auth.background';
import { LoginFormComponent } from '../../components/login-form/login-form.component';
import { TabsComponent } from '@libs/components/tabs/tabs.component';
import { TabComponent } from '@libs/components/tab/tab.component';
import { ForgotPasswordComponent } from '@libs/components/forgot-password/forgot-password.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [AuthComponent, LoginFormComponent, TabsComponent, TabComponent],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  protected readonly footerItem = signal(patientFooterInfo);
  protected readonly signInForm = signal(LoginFormComponent);
  protected readonly forgotPassword = signal(ForgotPasswordComponent);
}

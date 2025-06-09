import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuthComponent } from '@libs/components/auth/auth.component';
import { TabsComponent } from '@libs/components/tabs/tabs.component';
import { adminFooterInfo } from '@libs/constants/auth.background';
import { TabComponent } from '@libs/components/tab/tab.component';
import { LoginFormComponent } from '../../components/login-form/login-form.component';
import { ForgotPasswordComponent } from '@libs/components/forgot-password/forgot-password.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    AuthComponent,
    TabsComponent,
    TabComponent,
    LoginFormComponent,
    ForgotPasswordComponent,
  ],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  protected readonly footerInfo = adminFooterInfo;
  protected readonly signInForm = LoginFormComponent;
  protected readonly forgotPassword = ForgotPasswordComponent;
}

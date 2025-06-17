import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuthComponent } from '@shared/components/auth/auth.component';
import { patientFooterInfo } from '@shared/constants/auth.background';
import { LoginFormComponent } from '@shared/components/login-form/login-form.component';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { TabComponent } from '@shared/components/tab/tab.component';
import { ForgotPasswordComponent } from '@shared/components/forgot-password/forgot-password.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    AuthComponent,
    LoginFormComponent,
    TabsComponent,
    TabComponent,
    ForgotPasswordComponent,
  ],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  protected readonly footerItem = patientFooterInfo;
}

import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AuthComponent } from '@libs/components/auth/auth.component';
import { patientFooterInfo } from '@libs/constants/auth.background';
import { LoginFormComponent } from '../../components/login-form/login-form.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [AuthComponent, LoginFormComponent],
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  protected readonly footerItem = signal(patientFooterInfo);
}

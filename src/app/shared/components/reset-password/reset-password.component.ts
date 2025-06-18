import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ForgotPasswordComponent } from '../forgot-password/forgot-password.component';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [ForgotPasswordComponent],
  templateUrl: './reset-password.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResetPasswordComponent {}

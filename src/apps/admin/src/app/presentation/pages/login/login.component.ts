import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AuthBackgroundComponent } from '../../../../../../../libs/components/auth-background/auth-background.component';
import { ButtonComponent } from '../../../../../../../libs/components/button/button.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AuthBackgroundComponent, ButtonComponent],
})
export class LoginPageComponent {
  footerInfo = signal([
    {
      title: 'Enterprise-Grade Security',
      description:
        'Multi-factor authentication and advanced security measures to protect healthcare systems and data.',
    },
    {
      title: 'Privileged Access Management',
      description: 'Role-based permissions and access controls to maintain system integrity.',
    },
    {
      title: 'HIPAA Compliant Access',
      description:
        'Our systems maintain strict compliance with healthcare regulations and security standards.',
    },
  ]);
}

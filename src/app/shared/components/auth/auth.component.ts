import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FooterItem } from '@shared/models/auth-background';

@Component({
  selector: 'app-auth',
  standalone: true,
  templateUrl: './auth.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthComponent {
  public readonly headerTitle = input.required<string>();
  public readonly headerDescription = input.required<string>();
  public readonly footerInfo = input.required<FooterItem[]>();
  public readonly portalName = input.required<string>();
  public readonly portalDescription = input.required<string>();
}

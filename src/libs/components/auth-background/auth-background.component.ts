import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FooterItem } from '@libs/models/auth-background';

@Component({
  selector: 'app-auth-background',
  standalone: true,
  templateUrl: './auth-background.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthBackgroundComponent {
  public readonly headerTitle = input.required<string>();
  public readonly headerDescription = input.required<string>();
  public readonly footerInfo = input.required<FooterItem[]>();
  public readonly portalName = input.required<string>();
  public readonly portalDescription = input.required<string>();
}

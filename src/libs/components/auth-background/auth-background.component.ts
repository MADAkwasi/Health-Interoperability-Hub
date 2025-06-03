import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-auth-background',
  standalone: true,
  templateUrl: './auth-background.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthBackgroundComponent {
  public readonly headerTitle = input.required<string>();
  public readonly headerDescription = input.required<string>();
  public readonly footerInfo = input.required<{ title: string; description: string }[]>();
  public readonly portalName = input.required<string>();
  public readonly portalDescription = input.required<string>();
}

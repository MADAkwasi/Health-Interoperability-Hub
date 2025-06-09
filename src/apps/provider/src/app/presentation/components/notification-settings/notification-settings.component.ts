import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-notification-settings',
  standalone: true,
  imports: [],
  templateUrl: './notification-settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationSettingsComponent {}

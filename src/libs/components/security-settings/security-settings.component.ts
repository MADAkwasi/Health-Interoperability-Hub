import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-security-settings',
  standalone: true,
  imports: [],
  templateUrl: './security-settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecuritySettingsComponent {}

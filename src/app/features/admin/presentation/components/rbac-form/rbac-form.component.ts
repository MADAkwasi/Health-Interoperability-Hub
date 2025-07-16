import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { ButtonComponent, InputComponent } from '@shared/components';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-rbac-form',
  standalone: true,
  imports: [SlideToggleComponent, ButtonComponent, InputComponent, SettingsHeadingComponent],
  templateUrl: './rbac-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RBACFormComponent {
  protected readonly passwordExpiry = new FormControl(90, [Validators.pattern(/^\d+$/)]);
  protected readonly lockoutThreshold = new FormControl(5, [Validators.pattern(/^\d+$/)]);
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ButtonComponent, InputComponent } from '@shared/components';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { deidentificationRules } from '@shared/constants/de-identification';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [SettingsHeadingComponent, ButtonComponent, InputComponent, SlideToggleComponent],
  templateUrl: './settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPageComponent {
  protected readonly controls = deidentificationRules;
  protected readonly passwordExpiry = new FormControl(90, [Validators.pattern(/^\d+$/)]);
  protected readonly lockoutThreshold = new FormControl(5, [Validators.pattern(/^\d+$/)]);
}

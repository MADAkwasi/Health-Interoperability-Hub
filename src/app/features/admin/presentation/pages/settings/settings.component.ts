import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { RBACFormComponent } from '../../components/rbac-form/rbac-form.component';
import { DeIdentificationFormComponent } from '../../components/de-identification-form/de-identification-form.component';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [SettingsHeadingComponent, RBACFormComponent, DeIdentificationFormComponent],
  templateUrl: './settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPageComponent {}

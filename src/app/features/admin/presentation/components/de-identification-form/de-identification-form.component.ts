import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@shared/components';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { deidentificationRules } from '@shared/constants/de-identification';

@Component({
  selector: 'app-de-identification-form',
  standalone: true,
  imports: [SlideToggleComponent, ButtonComponent],
  templateUrl: './de-identification-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeIdentificationFormComponent {
  protected readonly controls = deidentificationRules;
}
